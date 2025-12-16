import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { PresentationData } from "../types";

export const generateWordFile = async (data: PresentationData) => {
  // Create a new Document
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // Title Page
          new Paragraph({
            text: data.mainTitle,
            heading: HeadingLevel.TITLE,
            spacing: { after: 200 },
          }),
          new Paragraph({
            text: data.subTitle,
            heading: HeadingLevel.SUBTITLE,
            spacing: { after: 400 },
          }),
          
          // Slides
          ...data.slides.flatMap((slide, index) => [
            new Paragraph({
              text: `Slide ${index + 1}: ${slide.title}`,
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 400, after: 200 },
            }),
            ...slide.bulletPoints.map((point) =>
              new Paragraph({
                text: point,
                bullet: {
                  level: 0,
                },
              })
            ),
            new Paragraph({
              children: [
                new TextRun({
                  text: "Speaker Notes: ",
                  bold: true,
                  break: 1,
                }),
                new TextRun({
                    text: slide.speakerNotes,
                    italics: true
                }),
              ],
              spacing: { before: 200 },
            }),
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Visual Prompt: ",
                        bold: true,
                        break: 1,
                        size: 16 // 8pt
                    }),
                    new TextRun({
                        text: slide.imagePrompt,
                        size: 16, // 8pt
                        color: "666666"
                    })
                ]
            })
          ]),
        ],
      },
    ],
  });

  // Generate and Download
  const blob = await Packer.toBlob(doc);
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${data.topic.replace(/\s+/g, "_")}_Script.docx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};