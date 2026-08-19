const { Document, Packer, Paragraph, TextRun, HeadingLevel, PageBreak, AlignmentType } = require('docx');
const fs = require('fs');

const quotes = [
  { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela", category: "Power of Education" },
  { text: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.", author: "Brian Herbert", category: "Growth Mindset" },
  { text: "Education is not the filling of a pail, but the lighting of a fire.", author: "William Butler Yeats", category: "Inspiration" },
  { text: "Your education is a dress rehearsal for a life that is yours to lead.", author: "Nora Ephron", category: "Future Possibilities" },
  { text: "Knowledge is power, and power is what creates change.", author: "Unknown", category: "Power of Education" },
];

const sections = [];

sections.push(
  new Paragraph({
    text: "100 Motivational Quotes",
    heading: HeadingLevel.HEADING_1,
    alignment: AlignmentType.CENTER,
    spacing: { before: 400, after: 200 }
  }),
  new Paragraph({
    text: "For Student Support & Persistence",
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }),
  new PageBreak()
);

const categories = {};
quotes.forEach(q => {
  if (!categories[q.category]) categories[q.category] = [];
  categories[q.category].push(q);
});

Object.entries(categories).forEach(([cat, quoteList]) => {
  sections.push(
    new Paragraph({
      text: cat.toUpperCase(),
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 200, after: 150 }
    })
  );
  
  quoteList.forEach((q, i) => {
    sections.push(
      new Paragraph({
        text: `${i + 1}. "${q.text}"`,
        spacing: { before: 100, after: 50 }
      }),
      new Paragraph({
        text: `— ${q.author}`,
        spacing: { after: 150 },
        alignment: AlignmentType.RIGHT
      })
    );
  });
});

const doc = new Document({ sections: [{ children: sections }] });
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/Users/manojkulkarni/Claude Projects/resources/Motivational-Quotes-Resource.docx', buffer);
  console.log('✅ Word document created!');
});
