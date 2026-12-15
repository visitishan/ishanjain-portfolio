import { jsPDF } from 'jspdf';
import type { ResumeData } from '../data/resume';

export interface PdfExportOptions {
  mode: 'concise' | 'detailed';
  includeProjects: boolean;
  includeCerts: boolean;
}

/**
 * Generates an ATS-friendly, selectable-text A4 PDF directly from the
 * structured resume data and the active UI toggle state on /resume.
 */
export function generateResumePdf(data: ResumeData, options: PdfExportOptions): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 15;
  const maxWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 14;
  let y = 16;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > bottomLimit) {
      doc.addPage();
      y = 16;
    }
  };

  const addWrappedText = (
    text: string,
    x: number,
    width: number,
    lineHeight: number,
    fontSize: number,
    style: 'normal' | 'bold' | 'italic' = 'normal',
    color: [number, number, number] = [30, 41, 59],
  ) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, width) as string[];
    lines.forEach((line) => {
      ensureSpace(lineHeight + 1);
      doc.text(line, x, y);
      y += lineHeight;
    });
  };

  const addSectionHeader = (title: string) => {
    ensureSpace(12);
    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(38, 84, 69); // Deep Forest (#265445)
    doc.text(title.toUpperCase(), marginX, y);
    y += 1.8;
    doc.setDrawColor(203, 213, 225); // Slate-300
    doc.setLineWidth(0.3);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.5;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(15, 23, 42);
  doc.text(data.name, marginX, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(data.headline, marginX, y);
  y += 5;

  // Contact row (no phone number for privacy)
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const contactLine = `${data.location}  |  ${data.email}  |  ishanja.in  |  github.com/visitishan  |  linkedin.com/in/visitishan`;
  const contactLines = doc.splitTextToSize(contactLine, maxWidth) as string[];
  contactLines.forEach((line) => {
    doc.text(line, marginX, y);
    y += 4.2;
  });
  y += 1;

  // Summary
  addSectionHeader('Summary');
  addWrappedText(data.summary, marginX, maxWidth, 4.4, 9.5, 'normal', [30, 41, 59]);

  // Experience
  addSectionHeader('Experience');
  const visibleExperience =
    options.mode === 'concise'
      ? data.experience.filter((item) => !item.isEarly)
      : data.experience;

  visibleExperience.forEach((exp) => {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(`${exp.role} — ${exp.company}`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    const rightMeta = `${exp.period} | ${exp.location}`;
    doc.text(rightMeta, pageWidth - marginX, y, { align: 'right' });
    y += 4.6;

    exp.highlights.forEach((bullet) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      doc.setTextColor(51, 65, 85);
      const bulletLines = doc.splitTextToSize(bullet, maxWidth - 5) as string[];
      bulletLines.forEach((line, idx) => {
        ensureSpace(4.5);
        if (idx === 0) {
          doc.text('•', marginX + 1.5, y);
        }
        doc.text(line, marginX + 5, y);
        y += 4.2;
      });
    });

    if (exp.stack && exp.stack.length > 0) {
      addWrappedText(
        `Stack: ${exp.stack.join(', ')}`,
        marginX + 5,
        maxWidth - 5,
        4.0,
        8.5,
        'italic',
        [100, 116, 139],
      );
    }
    y += 2;
  });

  // Education
  addSectionHeader('Education');
  data.education.forEach((edu) => {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(15, 23, 42);
    doc.text(edu.degree, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(edu.period, pageWidth - marginX, y, { align: 'right' });
    y += 4.3;

    addWrappedText(edu.institution, marginX, maxWidth, 4.2, 9.2, 'normal', [51, 65, 85]);
    y += 1;
  });

  // Technical Skills
  addSectionHeader('Technical Skills');
  data.skills.forEach((group) => {
    ensureSpace(8);
    addWrappedText(
      `${group.category}: ${group.items.join(', ')}`,
      marginX,
      maxWidth,
      4.3,
      9.2,
      'normal',
      [30, 41, 59],
    );
  });

  // Selected Projects
  if (options.includeProjects && data.selectedProjects.length > 0) {
    addSectionHeader('Selected Projects');
    data.selectedProjects.forEach((proj) => {
      ensureSpace(10);
      addWrappedText(
        `${proj.name} (${proj.stack.join(', ')}) — ${proj.tagline}`,
        marginX,
        maxWidth,
        4.3,
        9.2,
        'normal',
        [30, 41, 59],
      );
    });
  }

  // Honors & Recognition
  if (options.includeCerts && data.honors.length > 0) {
    addSectionHeader('Honors & Recognition');
    data.honors.forEach((honor) => {
      const label = honor.subtitle ? `• ${honor.title} — ${honor.subtitle}` : `• ${honor.title}`;
      addWrappedText(label, marginX, maxWidth, 4.3, 9.2, 'normal', [15, 23, 42]);
    });
  }

  // Footer timestamp
  ensureSpace(8);
  y += 2;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  const generatedOn = new Date().toISOString().slice(0, 10);
  doc.text(`Generated live from ishanja.in/resume on ${generatedOn}`, marginX, y);

  doc.save('Ishan_Jain_Resume.pdf');
}
