// No installation or dependencies needed. Run from the repository root.
const fs = require('node:fs');
const expected = {
  "public/index.html": "56e5e6641d2b7cb01cedba56391eb57ed15519e95c6b69d672e1d4b344ac66f9",
  "public/Ultra/OakD.js": "06bebe05ebfdb5ad827398fc59bd16349ba9eab0b097be12b6a06827a76c3239",
  "public/Ultra/OakN.js": "8aa92696702b1d3a1ca3fa76c0b6c9792a026152b2786c4c95dcd5006aa0f0f3",
  "public/Ultra/OakORM.js": "4bcfb9dfef48e69ffca19b3b23bf6af7cffc19b7fab45906382c8db971652f55",
  "public/Ultra/PlasterD.js": "2851cdfd0eadf3ec6748a30fbc4c12a17a970c7d075081c1e03552f04a7a4646",
  "public/Ultra/PlasterN.js": "bd44665822d4e2f1bda8c0d1d19d3f9ea80088c8dcbf746d6337b4f1d2a50a76",
  "public/Ultra/PlasterORM.js": "e2de049e3ee2eb267ad6ab226a346cbfe1fcd7e3c207aab86191c4b4838eed81",
  "public/Ultra/SteelD.js": "301b6f6cd1cfae6d21683e48eff4850fa8cdb4fa0d8011c00856d43de3c1e118",
  "public/Ultra/SteelN.js": "a69c063e1d24d73cc3f8bb7408a352340598405e05592248835754c06793f0f4",
  "public/Ultra/SteelORM.js": "35f03e3d8465fa61cb04e3658213a12147aaf063893803c8bec8c674cd69c51c",
  "public/Ultra/RampartD.js": "6fd97d9abb3cb7d1add84fbe321ad05810d376d4d0ad193d4c783adcd3e3e526",
  "public/Ultra/RampartN.js": "198f92615dc67d29ebea07aec3edf8e43cebe40cb34f9cf564f3c3a04bcf8325",
  "public/Ultra/RampartORM.js": "a348b730192768902bfa8aef9a4e25818e014d3a4591360984fe76c577dc6959"
};
const files = Object.keys(expected);
const missing = files.filter(file=>!fs.existsSync(file)||!fs.statSync(file).isFile()||fs.statSync(file).size<1);
if (missing.length) {
  console.error('Check the public folder and uppercase U in Ultra. Missing or empty files follow.');
  console.error(missing.join('\n'));
  process.exit(1);
}
const crypto = require('node:crypto');
for (const name of files) {
  const data = fs.readFileSync(name,'utf8').replace(/\r\n/g,'\n');
  if (crypto.createHash('sha256').update(data).digest('hex')!==expected[name]) throw Error('Wrong or incomplete V13 file '+name);
}
console.log('PARANOMAL TUBE V13 passed. All 13 public files match this release.');
