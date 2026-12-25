export const siteConfig = {
  name: "Subha Maity & Associates",
  shortName: "Subha Maity",
  tagline: "Associates",
  gstin: "19GQVPM9665L1ZC",
  phoneDisplay: "+91 76020 77133",
  phoneHref: "tel:+917602077133",
  whatsappNumber: "917602077133",
  email: "subhamaityassociates@yahoo.com",
  emailHref: "mailto:subhamaityassociates@yahoo.com",
  addressLine1: "1st Floor, Sreemoyee Complex, Near Bank of India",
  addressLine2: "Satmile, Contai, Purba Medinipur, 721452 West Bengal",
  fullAddress:
    "1st Floor, Sreemoyee Complex, Near Bank of India, Satmile, Contai, Purba Medinipur, 721452 West Bengal",
  plusCode: "RJ6X+G2 Satmile, West Bengal",
  coordinates: {
    lat: 21.8112675,
    lng: 87.6475194,
  },
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3704.1983094087477!2d87.64494447505447!3d21.81126748004093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a03292cfaa0237d%3A0xd94275e1484d0a4!2sSUBHA%20MAITY%20%26%20ASSOCIATES!5e0!3m2!1sen!2sin!4v1798225480996!5m2!1sen!2sin",
  mapsPlaceUrl:
    "https://www.google.com/maps/place/SUBHA+MAITY+%26+ASSOCIATES/@21.8112675,87.6449445,17z/data=!4m14!1m7!3m6!1s0x3a03292cfaa0237d:0xd94275e1484d0a4!2sSUBHA+MAITY+%26+ASSOCIATES!8m2!3d21.8112675!4d87.6475194!16s%2Fg%2F11wy2142xf!3m5!1s0x3a03292cfaa0237d:0xd94275e1484d0a4!8m2!3d21.8112675!4d87.6475194!16s%2Fg%2F11wy2142xf",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=21.8112675,87.6475194",
} as const;

export function getWhatsAppUrl(message?: string) {
  const text =
    message ??
    "Hello Subha Maity & Associates, I need assistance with tax and financial services.";
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
