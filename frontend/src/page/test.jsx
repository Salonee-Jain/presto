import React, { useState, useRef } from 'react';
import Modal from 'react-modal';
import YouTube from 'react-youtube';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

Modal.setAppElement('#root');

const SlideEditor = () => {
  const [elements, setElements] = useState([]);
  const [modalType, setModalType] = useState(null);
  const [currentElement, setCurrentElement] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Modal data states remain the same
  const [textData, setTextData] = useState({ text: '', fontSize: '1em', color: '#000000', size: { width: 100, height: 50 }, position: { x: 0, y: 0 } });
  const [imageData, setImageData] = useState({ src: '', alt: '', size: { width: 100, height: 100 }, position: { x: 0, y: 0 }, file: null });
  const [videoData, setVideoData] = useState({ url: '', autoplay: false, size: { width: 200, height: 150 }, position: { x: 0, y: 0 } });
  const [codeData, setCodeData] = useState({ code: '', language: 'javascript', fontSize: '1em', size: { width: 200, height: 100 }, position: { x: 0, y: 0 } });

  const elementRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleMouseDown = (e, element) => {
    if (e.target.classList.contains('resize-handle')) {
      setIsResizing(true);
    } else {
      setIsDragging(true);
      const rect = e.currentTarget.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
    setCurrentElement(element);
    e.stopPropagation();
  };

  const handleMouseMove = (e) => {
    if (!currentElement) return;

    if (isDragging) {
      const canvasRect = e.currentTarget.getBoundingClientRect();
      const newX = e.clientX - canvasRect.left - dragOffset.x;
      const newY = e.clientY - canvasRect.top - dragOffset.y;

      setElements(elements.map(el => {
        if (el.id === currentElement.id) {
          return {
            ...el,
            position: { x: newX, y: newY }
          };
        }
        return el;
      }));
    } else if (isResizing) {
      const canvasRect = e.currentTarget.getBoundingClientRect();
      const newWidth = e.clientX - canvasRect.left - currentElement.position.x;
      const newHeight = e.clientY - canvasRect.top - currentElement.position.y;

      setElements(elements.map(el => {
        if (el.id === currentElement.id) {
          return {
            ...el,
            size: {
              width: Math.max(50, newWidth),
              height: Math.max(50, newHeight)
            }
          };
        }
        return el;
      }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
    setCurrentElement(null);
  };

  const openModal = (type, element = null) => {
    setModalType(type);
    setCurrentElement(element);
    if (element) {
      if (type === 'text') setTextData(element);
      if (type === 'image') setImageData(element);
      if (type === 'video') setVideoData(element);
      if (type === 'code') setCodeData(element);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageData({ ...imageData, src: e.target.result, file: file });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDirectImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newElement = {
          id: elements.length,
          type: 'image',
          position: { x: 50, y: 50 },
          src: e.target.result,
          alt: file.name,
          size: { width: 100, height: 100 },
          file: file
        };
        setElements([...elements, newElement]);
      };
      reader.readAsDataURL(file);
    }
  };

  const addOrUpdateElement = (type) => {
    const newElement = {
      id: currentElement ? currentElement.id : elements.length,
      type,
      position: currentElement ? currentElement.position : { x: 50, y: 50 },
      ...(type === 'text' ? textData : 
        type === 'image' ? imageData : 
          type === 'video' ? videoData : 
            codeData),
    };

    if (currentElement) {
      setElements(elements.map(el => el.id === currentElement.id ? newElement : el));
    } else {
      setElements([...elements, newElement]);
    }
    closeModal();
  };

  const closeModal = () => {
    setModalType(null);
    setCurrentElement(null);
  };

  const extractYouTubeVideoId = (url) => {
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
    return match ? match[1] : null;
  };

  return (
    <div>
      <div 
        style={{ 
          width: '100%', 
          height: '80vh', 
          border: '1px solid #ccc', 
          position: 'relative', 
          margin: '20px 0',
          overflow: 'hidden'
        }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {elements.map((el) => (
          <div
            key={el.id}
            ref={elementRef}
            style={{
              position: 'absolute',
              top: el.position.y,
              left: el.position.x,
              border: '1px solid grey',
              padding: '5px',
              width: el.size?.width || 'auto',
              height: el.size?.height || 'auto',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
            }}
            onMouseDown={(e) => handleMouseDown(e, el)}
            onDoubleClick={() => openModal(el.type, el)}
          >
            {el.type === 'text' && (
              <div style={{ fontSize: el.fontSize, color: el.color }}>{el.text}</div>
            )}
            {el.type === 'image' && (
              <img src={el.src} alt={el.alt} style={{ width: '100%', height: '100%' }} />
            )}
            {el.type === 'video' && (
              <YouTube 
                videoId={extractYouTubeVideoId(el.url)} 
                opts={{ 
                  width: '100%', 
                  height: '100%', 
                  playerVars: { autoplay: el.autoplay ? 1 : 0 } 
                }} 
              />
            )}
            {el.type === 'code' && (
              <SyntaxHighlighter 
                language={el.language} 
                style={vscDarkPlus} 
                customStyle={{ fontSize: el.fontSize, margin: 0, width: '100%', height: '100%' }}
              >
                {el.code}
              </SyntaxHighlighter>
            )}
            <div
              className="resize-handle"
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '10px',
                height: '10px',
                background: '#4a9eff',
                cursor: 'se-resize',
                borderRadius: '50%'
              }}
            />
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button onClick={() => openModal('text')} className="px-4 py-2 bg-blue-500 text-white rounded">Add Text</button>
        <button onClick={() => openModal('image')} className="px-4 py-2 bg-blue-500 text-white rounded">Add Image</button>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleDirectImageUpload}
        />
        <button 
          onClick={() => fileInputRef.current.click()} 
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Import Image
        </button>
        <button onClick={() => openModal('video')} className="px-4 py-2 bg-blue-500 text-white rounded">Add Video</button>
        <button onClick={() => openModal('code')} className="px-4 py-2 bg-blue-500 text-white rounded">Add Code</button>
      </div>

      {/* Modals remain the same */}
      {modalType === 'text' && (
        <Modal isOpen={true} onRequestClose={closeModal}>
          <h2>Text Properties</h2>
          <input placeholder="Text" value={textData.text} onChange={(e) => setTextData({ ...textData, text: e.target.value })} />
          <input placeholder="Font Size (em)" value={textData.fontSize} onChange={(e) => setTextData({ ...textData, fontSize: e.target.value })} />
          <input type="color" value={textData.color} onChange={(e) => setTextData({ ...textData, color: e.target.value })} />
          <button onClick={() => addOrUpdateElement('text')}>Save</button>
        </Modal>
      )}

      {/* Image Modal */}
      {modalType === 'image' && (
        <Modal isOpen={true} onRequestClose={closeModal}>
          <h2>Image Properties</h2>
          <div>
            <h3>Option 1: Enter Image URL</h3>
            <input placeholder="Image URL" value={imageData.src} onChange={(e) => setImageData({ ...imageData, src: e.target.value })} />
          </div>
          <div>
            <h3>Option 2: Upload Local Image</h3>
            <input type="file" accept="image/*" onChange={handleFileUpload} />
          </div>
          <input placeholder="Alt Text" value={imageData.alt} onChange={(e) => setImageData({ ...imageData, alt: e.target.value })} />
          <button onClick={() => addOrUpdateElement('image')}>Save</button>
        </Modal>
      )}

      {/* Video Modal */}
      {modalType === 'video' && (
        <Modal isOpen={true} onRequestClose={closeModal}>
          <h2>Video Properties</h2>
          <input placeholder="YouTube URL" value={videoData.url} onChange={(e) => setVideoData({ ...videoData, url: e.target.value })} />
          <label>
            Autoplay: 
            <input type="checkbox" checked={videoData.autoplay} onChange={(e) => setVideoData({ ...videoData, autoplay: e.target.checked })} />
          </label>
          <button onClick={() => addOrUpdateElement('video')}>Save</button>
        </Modal>
      )}

      {/* Code Modal */}
      {modalType === 'code' && (
        <Modal isOpen={true} onRequestClose={closeModal}>
          <h2>Code Properties</h2>
          <textarea placeholder="Code" value={codeData.code} onChange={(e) => setCodeData({ ...codeData, code: e.target.value })} />
          <input placeholder="Language" value={codeData.language} onChange={(e) => setCodeData({ ...codeData, language: e.target.value })} />
          <input placeholder="Font Size (em)" value={codeData.fontSize} onChange={(e) => setCodeData({ ...codeData, fontSize: e.target.value })} />
          <button onClick={() => addOrUpdateElement('code')}>Save</button>
        </Modal>
      )}
    </div>
  );
};

export default SlideEditor;
