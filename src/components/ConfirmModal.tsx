import { Modal, Button } from "react-bootstrap";

interface Props {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmModal({ show, onClose, onConfirm }: Props) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Body>Bạn chắc chắn muốn xóa?</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={onConfirm}>
          OK
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
