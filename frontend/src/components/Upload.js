import React from "react";
import { uploadFile } from "../api";

export default function Upload({ setUploaded }) {
  const handleUpload = async (e) => {
    await uploadFile(e.target.files[0]);
    setUploaded(true);
  };

  return <input type="file" onChange={handleUpload} />;
}