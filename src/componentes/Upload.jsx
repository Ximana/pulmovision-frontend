import { useState } from 'react';
import { Upload, Image } from 'lucide-react';

function UploadZone({ onFileSelect }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      onFileSelect(files[0]);
    }
  };

  const handleFileInput = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border-3 border-dashed rounded-xl p-8 md:p-12 text-center transition-all ${
        isDragging
          ? 'border-indigo-500 bg-indigo-50'
          : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="bg-indigo-100 p-4 rounded-full">
          {isDragging ? (
            <Upload className="text-indigo-600" size={48} />
          ) : (
            <Image className="text-indigo-600" size={48} />
          )}
        </div>

        <div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">
            {isDragging
              ? 'Solte a imagem aqui'
              : 'Arraste uma imagem de raio-X'}
          </h3>
          <p className="text-sm text-gray-500 mb-4">ou</p>

          <label className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium cursor-pointer hover:bg-indigo-700 transition-colors">
            Selecionar Arquivo
            <input
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
            />
          </label>
        </div>

        <p className="text-xs text-gray-500 mt-2">
          Formatos suportados: JPG, PNG, JPEG
        </p>
      </div>
    </div>
  );
}

export default UploadZone;