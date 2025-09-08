import { Table, Button } from "react-bootstrap";
import { BsPencilSquare, BsTrash } from "react-icons/bs";

export interface Book {
  id: number;
  title: string;
}

interface Props {
  books: Book[];
  onDelete: (id: number) => void;
  onEdit: (book: Book) => void;
}

export default function BookList({ books, onDelete, onEdit }: Props) {
  return (
    <Table bordered hover responsive>
      <thead>
        <tr>
          <th>ID</th>
          <th>Tiêu đề</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td>{book.id}</td>
            <td>{book.title}</td>
            <td>
              <Button
                variant="outline-secondary"
                size="sm"
                className="me-2"
                onClick={() => onEdit(book)}
              >
                <BsPencilSquare />
              </Button>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => onDelete(book.id)}
              >
                <BsTrash />
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
