import React, { useState } from "react";

function ProfileUpload({ setPhoto }) {

  const [preview, setPreview] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageURL = URL.createObjectURL(file);

      setPreview(imageURL);
      setPhoto(imageURL);
    }
  };


  return (
    <div className="profile-upload">

      <h3>Upload Profile Photo</h3>

      <input 
        type="file"
        accept="image/*"
        onChange={handleImage}
      />


      {preview && (
        <img
          src={preview}
          alt="Profile Preview"
          className="profile-preview"
        />
      )}

    </div>
  );
}

export default ProfileUpload;