// Only prefill catalog entries from this site. Preserve browser-restored drafts.
;(() => {
  const products = {
  "adamax-1032da-13mg": "Adamax (1032da) 13mg",
  "alixr-43mg": "ALIXR™ 43mg",
  "aod-9604-5mg": "AOD-9604 5mg",
  "ara-290-16mg": "ARA-290 16mg",
  "b-12-10mg-1mg-ml": "B-12 10mg 1mg/ml",
  "bpc-157-20mg": "BPC-157 20mg",
  "bpc-tb500-wolverine-10mg": "BPC/TB500 WOLVERINE 10mg",
  "cagrilintide-5mg": "Cagrilintide 5mg",
  "cardiogen-20mg": "Cardiogen 20mg",
  "cartalax-20mg": "Cartalax 20mg",
  "cjc-1295-ipamorelin-10mg": "CJC-1295 / Ipamorelin 10mg",
  "cjc-1295-nodac-ipamorelin-10mg": "CJC-1295 (noDac) / Ipamorelin 10mg",
  "cortagen-20mg": "Cortagen 20mg",
  "crystagen-20mg": "Crystagen 20mg",
  "dsip-5mg": "DSIP 5mg",
  "eloralintide-10mg": "Eloralintide 10mg",
  "epitalon-10mg-n-acetyl-amidate": "Epitalon 10mg | N-Acetyl Amidate",
  "ghk-cu-50mg": "GHK-CU 50mg",
  "ghrp-2-5mg": "GHRP-2 5mg",
  "glow-70mg": "GLOW 70mg",
  "h-s-n-blend": "H-S-N Blend",
  "hexarelin-2mg": "Hexarelin 2mg",
  "igf-1-lr3-1mg": "IGF-1 LR3 1mg",
  "illumineuro-50mg-semax-selank-pinealon-pe-22-28": "illumiNeuro®️ 50mg Semax Selank Pinealon Pe 22-28",
  "ipamorelin-10mg": "Ipamorelin 10mg",
  "klow": "KLOW™️",
  "kpv-10mg": "KPV 10mg",
  "l-carnitine-10ml-600mg-ml": "L-Carnitine 10ml 600mg/ml",
  "lipo-c-10ml": "Lipo-C 10ml",
  "ll-37-5mg": "LL-37 5mg",
  "melanotan-1-10mg": "Melanotan-1 10mg",
  "melanotan-2-10mg": "Melanotan-2 10mg",
  "mots-c-10mg": "MOTS-C 10mg",
  "mots-c-40mg": "MOTS-C 40mg",
  "nad-500mg": "Nad+ 500mg",
  "ovagen-20mg": "Ovagen 20mg",
  "p21-12mg": "P21 12mg",
  "pancragen-20mg": "Pancragen 20mg",
  "pnc-27-5mg": "PNC-27 5mg",
  "pt-141-10mg": "PT-141 10mg",
  "pump-shb-10ml": "Pump SHB 10ml",
  "r-05mg-tri-agonist": "R-05mg | Tri-Agonist",
  "r-10-cag-2-axistide-12mg": "R-10/Cag-2 | Axistide™️ 12mg",
  "r-10-mots-c-10-ascendtide-20mg": "R-10/Mots-C-10 | Ascendtide™️ 20mg",
  "r-10mg-tri-agonist": "R-10mg | Tri-Agonist",
  "r-20-cag-4-axistide-24mg": "R-20/Cag-4 | Axistide™️ 24mg",
  "r-40mg-tri-agonist": "R-40mg | Tri-Agonist",
  "r-pm-10ml": "R-PM 10ml",
  "raw-ahk-cu-1g-raw-powder": "Raw AHK-Cu 1g | Raw Powder",
  "raw-ghk-cu-1g-raw-powder": "Raw GHK-CU 1g | Raw Powder",
  "reta-10mg-tri-agonist": "Reta-10mg | Tri-Agonist",
  "reta-20mg-tri-agonist": "Reta-20mg | Tri-Agonist",
  "rt-10mg": "Rt-10mg",
  "rt-20mg": "Rt-20mg",
  "s-10mg-single-agonist": "S-10mg | Single-Agonist",
  "s-31-10mg": "S§-31 10mg",
  "selank-10mg-n-acetyl-amidate": "Selank 10mg | N-Acetyl Amidate",
  "semax-10mg-n-acetyl-amidate": "Semax 10mg | N-Acetyl Amidate",
  "sermorelin-5mg": "Sermorelin 5mg",
  "t-05mg-dual-agonist": "T-05mg | Dual-Agonist",
  "t-15mg-dual-agonist": "T-15mg | Dual-Agonist",
  "t-20mg-dual-agonist": "T-20mg | Dual-Agonist",
  "tb-500-10mg": "TB-500 10mg",
  "tesamorelin-10mg": "Tesamorelin 10mg",
  "tesamorelin-ipamorelin-10-3mg-tesarak": "Tesamorelin Ipamorelin 10/3mg TesaRAK®️",
  "tesamorelin-ipamorelin-cjc-1295-tb-500-21mg-ghrip": "Tesamorelin Ipamorelin CJC-1295 TB-500 21mg GhRIP™️",
  "tesofensine-500mcg": "Tesofensine 500mcg",
  "thymogen-20mg": "Thymogen 20mg",
  "thymosin-alpha-1-10mg": "Thymosin Alpha 1 10mg",
  "thymulin-10mg": "Thymulin 10mg",
  "tirz-30mg-dual-agonist": "Tirz-30mg | Dual-Agonist",
  "tirz-60mg-dual-agonist": "Tirz-60mg | Dual-Agonist",
  "tz-60mg": "Tz-60mg",
  "vilon-20mg": "Vilon 20mg",
  "vip-10mg": "VIP 10mg",
  "x-01-5-amino-1mq-50mg-jbsnf-000088-5mg-nmn-50mg": "X-01 5-Amino-1MQ 50mg JBSNF-000088 5mg NMN 50mg",
  "x-01-5-amino-1mq-50mg": "X-01 5-Amino-1MQ 50mg",
  "x-01-bam-15-50mg": "X-01 BAM-15 50mg",
  "x-01-j-147-10mg-dihexa-10mg-noopept-10mg-x60": "X-01 J-147 10MG DIHEXA 10MG NOOPEPT 10MG X60"
};
  const key = new URLSearchParams(location.search).get('item');
  const form = document.getElementById('briefForm34');
  if (!form || !Object.prototype.hasOwnProperty.call(products,key)) return;
  const info = form.querySelector('.rfq-selected');
  const link = info.querySelector('a');
  const record = new URL('record-' + key + '.html',location.href);
  link.textContent = products[key];
  link.href = record.href;
  if (window.pageLang38) link.search = '?lang=' + encodeURIComponent(window.pageLang38);
  const label = document.createElement('label');
  const name = document.createElement('span');
  name.textContent = info.querySelector('b').textContent;
  const source = document.createElement('input');
  source.type = 'hidden';
  source.value = products[key] + ' - ' + record.href;
  label.append(name, source);
  info.querySelector('b').replaceWith(label);
  info.hidden = false;
})();
