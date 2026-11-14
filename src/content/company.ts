/**
 * Company facts supplied by the project owner (November 2026).
 * They must be checked against the Ministry of Corporate Affairs record before launch.
 */
export const COMPANY = {
  legalName: "PENNYBLACK LABS PRIVATE LIMITED",
  shortName: "Penny Black Labs",
  product: "Exomaze",
  incorporated: "18 April 2023",
  incorporatedIso: "2023-04-18",
  cin: "U62099KL2023PTC080938",
  address: {
    lines: [
      "Building No. 60/49 E, 3rd Floor",
      "JC Chambers, Panampilly Nagar",
      "Ernakulam, Kerala 682036",
      "India",
    ],
    street: "Building No. 60/49 E, 3rd Floor, JC Chambers, Panampilly Nagar",
    locality: "Ernakulam",
    region: "Kerala",
    postalCode: "682036",
    country: "IN",
  },
} as const;

export const RELATIONSHIP = `Exomaze is a product of ${COMPANY.legalName}.`;

/** One-line product description used in the footer and metadata. */
export const PRODUCT_LINE =
  "Exomaze is a platform for buying and selling USDT in India, now under construction.";

/** Official contact details supplied by the project owner (November 2026). */
export const CONTACT = {
  phone: "+91 73065 86381",
  phoneHref: "tel:+917306586381",
  email: "pennyblacklabs@gmail.com",
  emailHref: "mailto:pennyblacklabs@gmail.com",
} as const;
