import { useParams } from "react-router-dom";

export default function ItemDetails() {
  const { itemId } = useParams();

  return (
    <h1>
      თქვენ ათვალიერებთ ელემენტს, რომლის ID არის: {itemId}
    </h1>
  );
}