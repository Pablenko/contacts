import React, { useState } from 'react';
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { Button } from "~/components/ui/button"
import { BACKEND_UPLOAD_ADDRESS } from './config';
import {UploadFileResponse} from './api';


export function FileUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const result = await fetch(BACKEND_UPLOAD_ADDRESS, {
        method: 'POST',
        body: formData,
      });

      const reasonJson = await result.json();
      // I assume response JSON matches UploadFileResponse structure. I know this is not 100% safe.
      let response = reasonJson as UploadFileResponse;

      if (!result.ok) {
        console.info("reason:", response.reason);
        setUploadStatus("Upload failed. status: " + result.status + "reason: " + response.reason);
      }
      else {
        setUploadStatus("File uploaded successfully. New: " + response.newCount + ", Updated: " + response.updatedCount);
      }
    }

    catch (error) {
      console.error(error);
      setUploadStatus("Upload failed. Reason: " + (error as Error).message);
    }
    setUploading(false);
  };

  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor="csvfile">CSV File</Label>
      <Input id="csvfile" type="file" accept=".csv" onChange={handleFileChange} />

      {file && (
        <div className="text-sm text-muted-foreground">Selected: {file.name}</div>
      )}

      <div className="flex gap-2">
        <Button onClick={handleUpload} disabled={!file || uploading}>
          {uploading ? `Uploading` : 'Upload'}
        </Button>
      </div>
      {uploadStatus && (<div className="text-sm text-muted-foreground">{uploadStatus}</div>)}
    </div>
  );
};

export default FileUploader;
