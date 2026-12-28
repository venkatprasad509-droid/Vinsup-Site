// Every .webp logo in src/assets/companies, in file-name order.
const files = import.meta.webpackContext("../assets/companies", {
  recursive: false,
  regExp: /\.webp$/,
});

const companyLogos = files.keys().sort().map((key) => files(key));

export default companyLogos;
