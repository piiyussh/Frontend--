import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ViewPaste() {
  const { id } = useParams();
  const [paste, setPaste] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/paste/${id}`)
      .then(res => setPaste(res.data.content))
      .catch(() => setPaste("Paste expired or not found"));
  }, [id]);

  return (
    <div>
      <h2>Paste Content</h2>
      <pre>{paste}</pre>
    </div>
  );
}
