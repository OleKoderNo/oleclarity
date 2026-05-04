/*
  Noroff Reader
  Cleans up fake spacing in Moodle book content.
*/

const bookContent = document.querySelector("#mod_book-chapter.book_content");

if (bookContent) {
	const paragraphs = bookContent.querySelectorAll("p");

	paragraphs.forEach((paragraph) => {
		const text = paragraph.textContent.replace(/\u00a0/g, "").trim();

		if (!text && paragraph.children.length === 0) {
			paragraph.remove();
		}
	});

	const listItems = bookContent.querySelectorAll("li");

	listItems.forEach((listItem) => {
		listItem.querySelectorAll("br").forEach((br) => {
			br.remove();
		});
	});
}
