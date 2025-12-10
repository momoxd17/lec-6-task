const peopleData = [
  {
    name: "أحمد محمد",
    description: "مهندس برمجيات مبدع متخصص في تطوير تطبيقات الويب",
    image: "https://via.placeholder.com/300x200?text=أحمد"
  },
  {
    name: "فاطمة علي",
    description: "مصممة جرافيك موهوبة بخبرة في تصميم الهويات البصرية",
    image: "https://via.placeholder.com/300x200?text=فاطمة"
  },
  {
    name: "محمود إبراهيم",
    description: "مدير مشاريع متمرس في إدارة فرق التطوير الكبيرة",
    image: "https://via.placeholder.com/300x200?text=محمود"
  }
];

const cardsContainer = document.getElementById("cards");

for (const person of peopleData) {
  const card = document.createElement("div");
  card.setAttribute("class", "card");
  const img = document.createElement("img");
  img.setAttribute("src", person.image);
  img.setAttribute("alt", person.name);
  const heading = document.createElement("h2");
  const headingText = document.createTextNode(person.name);
  heading.appendChild(headingText);
  const paragraph = document.createElement("p");
  const paragraphText = document.createTextNode(person.description);
  paragraph.appendChild(paragraphText);
  card.appendChild(img);
  card.appendChild(heading);
  card.appendChild(paragraph);
  cardsContainer.appendChild(card);
}
const allCards = document.querySelectorAll(".card");
allCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
  const colors = ["#f0f4ff", "#fff4f0", "#f0fff4"];
  card.style.backgroundColor = colors[index % colors.length];
});

