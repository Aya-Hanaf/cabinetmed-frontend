import jsPDF from "jspdf";

// tes icônes importées normalement
import adresseIcon from "../assets/logoadresse.png";
import phoneIcon from "../assets/logotelephone.jpg";

// charge une image pour jsPDF (sans base64)
function loadImage(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(img);
    });
}

export async function generateConsultationPdf(c) {
    const doc = new jsPDF();
    const blue = "#0A65C2";

    // Charger les logos (images React -> HTMLImageElement)
    const adrImg = await loadImage(adresseIcon);
    const phoneImg = await loadImage(phoneIcon);

    // ------------------------------------
    // 1️⃣ HEADER — Logo + informations
    // ------------------------------------
    if (c.cabinetLogoUrl) {
        const logoImg = await loadImage(c.cabinetLogoUrl);
        doc.addImage(logoImg, "PNG", 15, 10, 30, 30);
    }

    // Nom du cabinet
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(10, 70, 150);
    doc.text(c.cabinetNom || "Cabinet Médical", 120, 20, { align: "center" });

    // Spécialité
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(13);
    doc.text(c.cabinetSpecialite || "", 120, 30, { align: "center" });

    // Trait bleu
    doc.setDrawColor(10, 70, 150);
    doc.setLineWidth(1.2);
    doc.line(15, 45, 195, 45);

    let y = 55;

    // ------------------------------------
    // 2️⃣ Informtions PATIENT
    // ------------------------------------
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(0, 0, 0);
    doc.text("Informations Patient :", 15, y);
    y += 8;

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Nom : ${c.patientNom}`, 15, y); y += 6;
    doc.text(`Prénom : ${c.patientPrenom}`, 15, y); y += 6;
    doc.text(`CIN : ${c.patientCin}`, 15, y); y += 12;

    // ------------------------------------
    // 3️⃣ Détails Consultation
    // ------------------------------------
    doc.setFont("Helvetica", "bold");
    doc.text("Détails de la Consultation :", 15, y);
    y += 8;

    doc.setFont("Helvetica", "normal");
    doc.text(`Type : ${c.type}`, 15, y); y += 6;

    const date = c.dateConsultation
        ? c.dateConsultation.replace("T", " ").substring(0, 16)
        : "-";
    doc.text(`Date : ${date}`, 15, y); y += 10;

    // Examen clinique
    if (c.examenClinique) {
        doc.setFont("Helvetica", "bold");
        doc.text("Examen Clinique :", 15, y);
        y += 6;

        doc.setFont("Helvetica", "normal");
        const lines = doc.splitTextToSize(c.examenClinique, 170);
        doc.text(lines, 15, y);
        y += lines.length * 6 + 6;
    }

    // Examens supplémentaires
    if (c.examenSupplementaire) {
        doc.setFont("Helvetica", "bold");
        doc.text("Examens Supplémentaires :", 15, y);
        y += 6;

        doc.setFont("Helvetica", "normal");
        const lines = doc.splitTextToSize(c.examenSupplementaire, 170);
        doc.text(lines, 15, y);
        y += lines.length * 6 + 6;
    }

    // Diagnostic
    if (c.diagnostic) {
        doc.setFont("Helvetica", "bold");
        doc.text("Diagnostic :", 15, y);
        y += 6;

        doc.setFont("Helvetica", "normal");
        const lines = doc.splitTextToSize(c.diagnostic, 170);
        doc.text(lines, 15, y);
        y += lines.length * 6 + 6;
    }

    // Traitement
    if (c.traitement?.length) {
        doc.setFont("Helvetica", "bold");
        doc.text("Traitement :", 15, y);
        y += 6;

        doc.setFont("Helvetica", "normal");
        c.traitement.forEach(t => {
            doc.text(`• ${t}`, 20, y);
            y += 6;
        });
        y += 4;
    }

    // Observations
    if (c.observations) {
        doc.setFont("Helvetica", "bold");
        doc.text("Observations :", 15, y);
        y += 6;

        doc.setFont("Helvetica", "normal");
        const lines = doc.splitTextToSize(c.observations, 170);
        doc.text(lines, 15, y);
        y += lines.length * 6 + 6;
    }

    // ------------------------------------
    // 4️⃣ Signature médecin
    // ------------------------------------
    if (c.medecinSignatureUrl) {
        const sigImg = await loadImage(c.medecinSignatureUrl);
        doc.setFont("Helvetica", "bold");
        doc.text("Signature :", 15, y);
        y += 8;

        doc.addImage(sigImg, "PNG", 15, y, 60, 25);
        y += 40;
    }

    // ------------------------------------
    // 5️⃣ Footer + icônes
    // ------------------------------------
    doc.setDrawColor(10, 70, 150);
    doc.setLineWidth(1.2);
    doc.line(15, 260, 195, 260);

    doc.setFont("Helvetica", "italic");
    doc.setFontSize(12);
    doc.setTextColor(10, 70, 150);

    // Nom centré
    doc.text(c.cabinetNom, 105, 268, { align: "center" });

    // Icône adresse
    doc.addImage(adrImg, "PNG", 50, 273, 5, 5);
    doc.text(c.cabinetAdresse, 58, 277);

    // Icône téléphone
    doc.addImage(phoneImg, "PNG", 140, 273, 5, 5);
    doc.text(c.cabinetTel, 148, 277);

    // Sauvegarde
    doc.save(`consultation_${c.patientNom}_${c.patientPrenom}.pdf`);
}
