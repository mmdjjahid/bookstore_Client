import BookInfo from "@/components/BookInfo";

const BookDetailsPage = async ({ params }) => {
  const { books_id } = await params; 
  return (
     <BookInfo books_id={books_id}></BookInfo>
  );
};

export default BookDetailsPage;
