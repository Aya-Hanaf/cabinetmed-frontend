import jsPDF from "jspdf";
import adresseIcon from "../assets/logoadresse.png";
import phoneIcon from "../assets/logotelephone.jpg";

function loadImage(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(img);
    });
}

export async function generateFacturePdf(f) {
    const doc = new jsPDF();
    const blue = "#0A65C2";

    // Load icons
    const adrImg = await loadImage(adresseIcon);
    const phoneImg = await loadImage(phoneIcon);

    // Load cabinet logo if present
    let logoImg = null;
    if (f.cabinetLogoUrl) {
        logoImg = await loadImage(f.cabinetLogoUrl);
    }

    // ---------------- HEADER ----------------
    if (logoImg) {
        doc.addImage(logoImg, "PNG", 15, 10, 30, 30);
    }

    // Cabinet Name
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(10, 70, 150);
    doc.text(f.cabinetNom || "Cabinet Médical", 120, 20, { align: "center" });

    // Specialité
    if (f.cabinetSpecialite) {
        doc.setFontSize(14);
        doc.setFont("Helvetica", "italic");
        doc.text(f.cabinetSpecialite, 120, 28, { align: "center" });
    }

    // Subtitle
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(14);
    doc.text("FACTURE MÉDICALE", 120, 38, { align: "center" });

    // Blue line
    doc.setDrawColor(10, 70, 150);
    doc.setLineWidth(1.3);
    doc.line(15, 48, 195, 48);

    let y = 65;

    // ---------------- PATIENT INFO ----------------
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(15);
    doc.setTextColor(0, 0, 0);
    doc.text("Informations Patient :", 15, y);
    y += 10;

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(13);
    doc.text(`Nom : ${f.patientNom || ""}`, 15, y); y += 7;
    doc.text(`Prénom : ${f.patientPrenom || ""}`, 15, y); y += 14;

    // ---------------- FACTURE DETAILS ----------------
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Détails de la Facture :", 15, y);
    y += 10;

    const date = f.createdAt
        ? f.createdAt.replace("T", " ").substring(0, 16)
        : "-";

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(13);
    doc.text(`Date facture : ${date}`, 15, y); y += 7;
    doc.text(`Montant : ${f.montant} DH`, 15, y); y += 7;
    doc.text(`Mode de paiement : ${f.modePaiement}`, 15, y); 
    y += 20;

    // ---------------- FOOTER ----------------
    doc.setDrawColor(10, 70, 150);
    doc.setLineWidth(1.3);
    doc.line(15, 260, 195, 260);

    doc.setFont("Helvetica", "italic");
    doc.setFontSize(12);
    doc.setTextColor(10, 70, 150);
    doc.text(f.cabinetNom || "", 105, 268, { align: "center" });

    // Adresse
    if (f.cabinetAdresse) {
        doc.addImage(adrImg, "PNG", 50, 273, 6, 6);
        doc.text(f.cabinetAdresse, 59, 278);
    }

    // Téléphone
    if (f.cabinetTel) {
        doc.addImage(phoneImg, "PNG", 145, 273, 6, 6);
        doc.text(f.cabinetTel, 154, 278);
    }

    // Save
    doc.save(`facture_${f.patientNom}_${f.patientPrenom}.pdf`);
}
