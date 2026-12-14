/* =====================================================================
   CERTIFICATES DATA  -  THE ONLY FILE TO EDIT TO ADD A CERTIFICATE
   ---------------------------------------------------------------------
   ADD A CERTIFICATE (3 steps)
   1. Put the file in:  assets/certificates/
        - picture (jpg / png / webp)  -> shown as a card and opened in a viewer
        - PDF                          -> shown as a PDF card, opens in a new tab
   2. Copy ONE line below and change the name + title.
   3. Save, commit, push. Done.

   Fields
     file:    the file name WITHOUT the extension (jpg, jpeg, png, webp are found
              automatically). Example: "safety-certificate-ksa"
     src:     OR the full path with extension. Use this for a PDF:
              "assets/certificates/my-file.pdf"
     title:   the name shown on the card
     issuer:  (optional) who gave it, shown under the title
     date:    (optional) for example "2025" or "March 2025"
     thumb:   (optional) a smaller picture for the card
   The FIRST item is shown first. Titles are not translated (they are names).
   ===================================================================== */

var CERTIFICATES = [
  { src: "assets/certificates/safety-certificate-ksa.pdf", title: "Safety Certificate (KSA)", issuer: "1 million safe hours award", date: "2026" },
  // { file: "another-certificate", title: "Certificate name", issuer: "Issuer name", date: "2026" },
  // { src: "assets/certificates/some-document.pdf", title: "PDF certificate", issuer: "Issuer name", date: "2026" },
];
