import { useEffect, useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";

export interface Book {
  id: number;
  title: string;
}

interface Props {
  onAdd: (title: string) => void;
  onUpdate: (title: string) => void;
  editingBook: Book | null;
}

export default function BookForm({ onAdd, onUpdate, editingBook }: Props) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
    }
  }, [editingBook]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingBook) {
      onUpdate(title);
    } else {
      onAdd(title);
    }

    setTitle("");
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Row>
        <Col sm={9}>
          <Form.Control
            type="text"
            placeholder="Nhập tên sách..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Col>
        <Col sm={3}>
          <Button type="submit" className="w-100">
            {editingBook ? "Cập nhật" : "Thêm sách"}
          </Button>
        </Col>
      </Row>
    </Form>
  );
}
