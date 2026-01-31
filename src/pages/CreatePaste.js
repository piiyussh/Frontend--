import { useState } from "react";
import axios from "axios";

export default function CreatePaste() {
  const [content, setContent] = useState("");
  const [link, setLink] = useState("");

  const createPaste = async () => {
    const res = await axios.post("http://localhost:5000/api/paste", {
      content,
      expireMinutes: 60,
      maxViews: 5
    });
    setLink(`http://localhost:3000/paste/${res.data.pasteId}`);
  };

  return (
    <div>
      <h2>Create Paste</h2>
      <textarea rows="10" onChange={e => setContent(e.target.value)} />
      <br />
      <button onClick={createPaste}>Generate Link</button>
      {link && <p>Share: <a href={link}>{link}</a></p>}
    </div>
  );
}
