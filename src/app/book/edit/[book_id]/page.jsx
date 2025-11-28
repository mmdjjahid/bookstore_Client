import EditBook from "@/components/EditBook";

const bookEdit = async ({ params }) => {
  const { book_id } = await params; 
  console.log('edit',book_id)
  return (
    <EditBook books_id={book_id}></EditBook>
  );
};

export default bookEdit;