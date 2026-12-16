// Run with Playwright installed: node tests/xml-etax-htkk.cjs
// Optional: EDGE_PATH, BASELINE_HTML (previous release), REAL_XML (local-only source).
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'xml-etax-htkk.html'), 'utf8');
const fixture = fs.readFileSync(path.join(__dirname, 'fixtures/03-tndn-2021-251.xml'), 'utf8');
(async () => {
  const browser = await chromium.launch({headless:true,
    ...(process.env.EDGE_PATH ? {executablePath:process.env.EDGE_PATH} : {})});
  try {
    const page = await browser.newPage({acceptDownloads:true});
    const errors = [];page.on('pageerror', e => errors.push(e.message));
    await page.setContent(html);
    async function convert(xml) {
      await page.locator('#oldFile').setInputFiles({name:'source.xml',mimeType:'application/xml',buffer:Buffer.from(xml)});
      await page.locator('#convertBtn').click();
      await page.waitForFunction(() => !document.getElementById('downloadBtn').disabled || document.getElementById('log').textContent);
    }
    await convert(fixture);
    assert.equal(await page.locator('#downloadBtn').isDisabled(), false);
    assert.match(await page.locator('#summary').innerText(), /2\.5\.1 → XML mới: 2\.9\.4/);
    assert.match(await page.locator('#summary').innerText(), /20%/);
    const checks = await page.evaluate(src => {
      const source=parseXml(src), result=parseXml(outXml), frame=parseXml(loadLib().find(s=>s.info.ma==='892').xml);
      verifyLossless(source,result,frame,true);
      const same = n => gtgtTree(first(source,n))===gtgtTree(first(result,n));
      const blocked = [];
      const mutations = [
        d=>first(d,'ctA1').textContent='99999999',
        d=>first(d,'NNT').firstElementChild.textContent='OTHER',
        d=>first(d,'PLuc_03_2_TNDN').remove(),
        d=>first(d,'PL_ND92').firstElementChild.textContent='CORRUPT',
        d=>first(d,'ctC7_thuNhap').textContent='0',
        d=>first(d,'ctC7_thueSuat').textContent='17',
        d=>first(d,'ctC7_tenThueSuat').textContent='17%',
        d=>first(d,'ctC7_thuNhap').setAttribute('changed','1'),
        d=>first(d,'dsThMienThue').firstElementChild.setAttribute('id','WRONG')
      ];
      for(const mutate of mutations){const d=result.cloneNode(true);mutate(d);try{verifyLossless(source,d,frame,true);blocked.push(false)}catch{blocked.push(true)}}
      // Repeated source appendix rows, nil/attributes and an additional appendix stay intact.
      const extra=source.cloneNode(true), pl=first(extra,'PLuc');
      const extraRow=first(extra,'noiDungNamThu5').cloneNode(true);extraRow.setAttribute('id','repeat-2');extraRow.setAttributeNS('http://www.w3.org/2001/XMLSchema-instance','xsi:nil','false');
      first(extra,'BangChiTietSoLo').append(extraRow);
      const unknown=extra.createElementNS(pl.namespaceURI,'PLuc_Khac');unknown.setAttribute('id','extra');unknown.textContent='Dữ liệu khác';pl.append(unknown);
      const extended=convertLossless(extra,frame,[],true);verifyLossless(extra,extended,frame,true);
      return {main:val(result,'ctC7_thuNhap')===val(source,'ctC7'), rate:val(result,'ctC7_thueSuat'),
        pl:same('PLuc'), nnt:same('NNT'), period:same('KyKKhaiThue'), blocked,
        extended:gtgtTree(first(extra,'PLuc'))===gtgtTree(first(extended,'PLuc'))};
    },fixture);
    assert(checks.main && checks.pl && checks.nnt && checks.period && checks.extended);
    assert.equal(checks.rate,'20');assert(checks.blocked.every(Boolean));
    const xmlDownload=page.waitForEvent('download');await page.locator('#downloadBtn').click();
    const downloaded=await xmlDownload;const file=await downloaded.path();assert.match(fs.readFileSync(file,'utf8'),/<pbanTKhaiXML>2.9.4<\/pbanTKhaiXML>/);
    const reportDownload=page.waitForEvent('download');await page.locator('#reportBtn').click();
    const report=await reportDownload;assert.match(fs.readFileSync(await report.path(),'utf8'),/ĐỐI CHIẾU ĐẠT/);
    assert.match(fs.readFileSync(await report.path(),'utf8'),/03\/TNDN NĂM 2021/);
    for(const bad of ['<broken>',fixture.replace('<kyKKhai>2021</kyKKhai>','<kyKKhai>2022</kyKKhai>'),
      fixture.replace('<ctC9>200000</ctC9>','<ctC9>170000</ctC9>'),
      fixture.replace('<ctC8>0</ctC8>','<ctC8>1</ctC8>'),
      fixture.replace('<ctC7>1000000</ctC7>','<ctC7 changed="1">1000000</ctC7>'),
      fixture.replace('<ctC7>1000000</ctC7>','<ctC7>1000000</ctC7><ctC7>1</ctC7>')]) {
      await convert(bad);assert(await page.locator('#downloadBtn').isDisabled());assert(await page.locator('#reportBtn').isHidden());
      assert.equal(await page.evaluate(()=>outXml),'');
    }
    await convert(fixture);
    await page.locator('#oldFile').setInputFiles({name:'next.xml',mimeType:'application/xml',buffer:Buffer.from('<broken>')});
    assert(await page.locator('#downloadBtn').isDisabled());assert(await page.locator('#reportBtn').isHidden());
    // Compare old form outputs with the previous release, including QTT repeated rows.
    const cases=await page.evaluate(()=>loadLib().map(s=>({label:s.label,xml:s.xml})));
    const gtgt=await page.evaluate(()=>{
      const d=parseXml(loadLib().find(s=>s.profile?.preserveGTGT).xml), h=first(d,'HSoKhaiThue');
      const pl=d.createElementNS(h.namespaceURI,'PLuc');pl.innerHTML='<PL_NQ142_GTGT xmlns="'+h.namespaceURI+'"><HH_DV_MuaVaoTrongKy><BangKeTenHHDV id="1"><ct01>Hàng hóa A</ct01><ct02>123456</ct02></BangKeTenHHDV><BangKeTenHHDV id="2"><ct01>Hàng hóa B</ct01><ct02>987654</ct02></BangKeTenHHDV></HH_DV_MuaVaoTrongKy></PL_NQ142_GTGT>';h.append(pl);return serialize(d);
    });cases.push({label:'GTGT NQ142 repeated rows',xml:gtgt});
    let baseline;
    if(process.env.BASELINE_HTML){baseline=await browser.newPage();await baseline.setContent(fs.readFileSync(process.env.BASELINE_HTML,'utf8'))}
    for(const item of cases){
      await convert(item.xml);assert.equal(await page.locator('#downloadBtn').isDisabled(),false,item.label);
      const actual=await page.evaluate(()=>gtgtTree(parseXml(outXml).documentElement));
      if(baseline){
        await baseline.locator('#oldFile').setInputFiles({name:'existing.xml',mimeType:'application/xml',buffer:Buffer.from(item.xml)});
        await baseline.locator('#convertBtn').click();await baseline.waitForFunction(()=>!document.getElementById('downloadBtn').disabled);
        assert.equal(actual,await baseline.evaluate(()=>gtgtTree(parseXml(outXml).documentElement)),item.label);
      }
    }
    if(process.env.REAL_XML){await convert(fs.readFileSync(process.env.REAL_XML,'utf8'));assert.equal(await page.locator('#downloadBtn').isDisabled(),false);assert.match(await page.locator('#log').textContent(),/ĐỐI CHIẾU ĐẠT/)}
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({tndn:'PASS',fullAppendixComparison:'PASS',corruptionCases:checks.blocked.length,
      rejectedInputs:6,downloads:'PASS',staleDownload:'PASS',existingForms:cases.map(x=>x.label),baselineCompared:!!baseline,realFile:!!process.env.REAL_XML},null,2));
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
