import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Typography,
  Box,
  Button,
  Alert,
  TextField,
  IconButton,
  Tooltip,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import axios from 'axios';
import { API_BASE } from '../config';
import EditTitleDialog from '../components/EditTitleDialog';
import EditThumbnailDialog from '../components/EditThumbnailDialog';
import DeleteConfirmationDialog from '../components/DeleteConfirmationDialog';
import EditorHeader from '../components/EditorHeader';
import SlideFilmstrip from '../components/SlideFilmstrip';
import InsertToolbar from '../components/InsertToolbar';
import SlideElementContent from '../components/SlideElementContent';
import SlideshowOverlay from '../components/SlideshowOverlay';
import { buildSlideFromLayout } from '../slideLayouts';
import { TextDialog, ImageDialog, VideoDialog, CodeDialog } from '../components/Dialogs';

const Presentation = ({ presentations, setPresentations }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const presentation = presentations.find((p) => p.id === parseInt(id));
  const [title, setTitle] = useState(presentation?.name || 'Untitled Presentation');
  const [thumbnail, setThumbnail] = useState(presentation?.thumbnail || '');
  const [slides, setSlides] = useState(
    presentation?.slides || [{ id: Date.now(), elements: [], notes: '', layout: 'blank' }]
  );
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [slideshowOpen, setSlideshowOpen] = useState(false);
  const [slideshowStartIndex, setSlideshowStartIndex] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(() => {
    try {
      return localStorage.getItem('presto-show-speaker-notes') !== 'false';
    } catch {
      return true;
    }
  });
  const [elements, setElements] = useState([]);
  const [isTitleDialogOpen, setTitleDialogOpen] = useState(false);
  const [isThumbnailDialogOpen, setThumbnailDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [error, setError] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [currentElement, setCurrentElement] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const [textData, setTextData] = useState({
    text: '',
    fontSize: '1em',
    color: '#000000',
    size: { width: 200, height: 100 },
    position: { x: 50, y: 50 }
  });

  const [imageData, setImageData] = useState({
    src: '',
    alt: '',
    size: { width: 200, height: 200 },
    position: { x: 50, y: 50 },
    file: null
  });

  const [videoData, setVideoData] = useState({
    url: '',
    autoplay: false,
    size: { width: 320, height: 180 },
    position: { x: 50, y: 50 }
  });

  const [codeData, setCodeData] = useState({
    code: '',
    language: 'javascript',
    fontSize: '1em',
    size: { width: 300, height: 200 },
    position: { x: 50, y: 50 }
  });

  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('presto-show-speaker-notes', showSpeakerNotes ? 'true' : 'false');
    } catch {
      /* ignore */
    }
  }, [showSpeakerNotes]);

  useEffect(() => {
    if (slides[currentSlideIndex]) {
      setElements(slides[currentSlideIndex].elements || []);
    }

    if (presentation?.thumbnail) {
      setThumbnail(presentation.thumbnail);
    }
    const handleKeyDown = (event) => {
      if (modalType) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }

      switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        if (currentSlideIndex < slides.length - 1) {
          setCurrentSlideIndex((prevIndex) => prevIndex + 1);
        }
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        if (currentSlideIndex > 0) {
          setCurrentSlideIndex((prevIndex) => prevIndex - 1);
        }
        break;
      default:
        break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlideIndex, slides, presentation, modalType]);

  const saveToBackend = async (updatedPresentations) => {
    try {
      const token = sessionStorage.getItem('token');
      await axios.put(`${API_BASE}/store`, { store: { presentations: updatedPresentations } }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
    } catch (error) {
      setError('Failed to save changes. Please try again.');
    }
  };

  const handleSaveTitle = () => {
    const updatedPresentations = presentations.map((p) =>
      p.id === parseInt(id) ? { ...p, name: title } : p
    );
    setPresentations(updatedPresentations);
    saveToBackend(updatedPresentations);
    setTitleDialogOpen(false);
  };  

  const handleSaveThumbnail = async () => {
    try {
      const updatedPresentations = presentations.map((p) =>
        p.id === parseInt(id) ? { ...p, thumbnail } : p
      );
      setPresentations(updatedPresentations);
      await saveToBackend(updatedPresentations);
      setThumbnailDialogOpen(false);
    } catch (error) {
      setError('Failed to save thumbnail. Please try again.');
    }
  };

  const handleUpdateSlides = (updatedSlides) => {
    const updatedPresentations = presentations.map((p) =>
      p.id === parseInt(id) ? { ...p, slides: updatedSlides } : p
    );
    setSlides(updatedSlides);
    setPresentations(updatedPresentations);
    saveToBackend(updatedPresentations);
  };

  const handleAddSlide = (layoutId = 'blank') => {
    const slideId = Date.now();
    const newSlide = buildSlideFromLayout(layoutId, slideId);
    handleUpdateSlides([...slides, newSlide]);
    setCurrentSlideIndex(slides.length);
  };

  const handleDeleteSlide = () => {
    if (slides.length === 1) {
      handleDeletePresentation();
      return;
    }
    const updatedSlides = slides.filter((_, index) => index !== currentSlideIndex);
    handleUpdateSlides(updatedSlides);
    setCurrentSlideIndex(prev => (prev > 0 ? prev - 1 : 0));
  };

  const handleDeletePresentation = () => {
    const updatedPresentations = presentations.filter((p) => p.id !== parseInt(id));
    setPresentations(updatedPresentations);
    saveToBackend(updatedPresentations);
    navigate('/dashboard');
  };

  const handleBackToDashboard = async () => {
    try {
      const updatedPresentations = presentations.map((p) =>
        p.id === parseInt(id)
          ? {
            ...p,
            name: title,
            thumbnail,
            slides
          }
          : p
      );

      await saveToBackend(updatedPresentations);
      setPresentations(updatedPresentations);
      navigate('/dashboard');
    } catch (error) {
      setError('Failed to save changes. Please try again.');
    }
  };

  const handleMouseDown = (e, element) => {
    if (e.target.classList.contains('resize-handle')) {
      setIsResizing(true);
      setCurrentElement(element);
    } else {
      setIsDragging(true);
      setCurrentElement(element);
      const rect = e.currentTarget.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
    e.stopPropagation();
  };

  const validateThumbnail = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => reject(false);
      img.src = url;
    });
  };

  const handleMouseMove = (e) => {
    if (!currentElement) return;

    const canvasRect = e.currentTarget.getBoundingClientRect();
    const containerWidth = canvasRect.width;
    const containerHeight = canvasRect.height;

    if (isDragging) {
      const newX = e.clientX - canvasRect.left - dragOffset.x;
      const newY = e.clientY - canvasRect.top - dragOffset.y;

      const constrainedX = Math.max(0, Math.min(newX, containerWidth - currentElement.size.width));
      const constrainedY = Math.max(0, Math.min(newY, containerHeight - currentElement.size.height));

      const updatedElements = elements.map(el => {
        if (el.id === currentElement.id) {
          return {
            ...el,
            position: {
              x: constrainedX,
              y: constrainedY
            }
          };
        }
        return el;
      });
      setElements(updatedElements);

      const updatedSlides = slides.map((slide, index) =>
        index === currentSlideIndex
          ? { ...slide, elements: updatedElements }
          : slide
      );
      handleUpdateSlides(updatedSlides);
    } else if (isResizing) {
      const newWidth = e.clientX - canvasRect.left - currentElement.position.x;
      const newHeight = e.clientY - canvasRect.top - currentElement.position.y;

      const maxWidth = containerWidth - currentElement.position.x;
      const maxHeight = containerHeight - currentElement.position.y;
      const constrainedWidth = Math.max(50, Math.min(newWidth, maxWidth));
      const constrainedHeight = Math.max(50, Math.min(newHeight, maxHeight));

      const updatedElements = elements.map(el => {
        if (el.id === currentElement.id) {
          return {
            ...el,
            size: {
              width: constrainedWidth,
              height: constrainedHeight
            }
          };
        }
        return el;
      });
      setElements(updatedElements);

      const updatedSlides = slides.map((slide, index) =>
        index === currentSlideIndex
          ? { ...slide, elements: updatedElements }
          : slide
      );
      handleUpdateSlides(updatedSlides);
    }
  };

  const handleMouseUp = () => {
    if (isDragging || isResizing) {
      const updatedSlides = slides.map((slide, index) =>
        index === currentSlideIndex ? { ...slide, elements } : slide
      );
      handleUpdateSlides(updatedSlides);
    }
    setIsDragging(false);
    setIsResizing(false);
    setCurrentElement(null);
  };

  const handleDeleteElement = (elementId, e) => {
    e.stopPropagation();
    const updatedElements = elements.filter(el => el.id !== elementId);
    setElements(updatedElements);

    const updatedSlides = slides.map((slide, index) =>
      index === currentSlideIndex
        ? { ...slide, elements: updatedElements }
        : slide
    );
    handleUpdateSlides(updatedSlides);
  };

  const addOrUpdateElement = (type) => {
    const newElement = {
      id: currentElement ? currentElement.id : Date.now(),
      type,
      position: currentElement ? currentElement.position : { x: 50, y: 50 },
      size: currentElement ? currentElement.size : getDefaultSize(type),
      ...(type === 'text' ? textData :
        type === 'image' ? imageData :
          type === 'video' ? videoData :
            codeData),
    };

    const updatedElements = currentElement
      ? elements.map(el => el.id === currentElement.id ? newElement : el)
      : [...elements, newElement];

    setElements(updatedElements);

    const updatedSlides = slides.map((slide, index) =>
      index === currentSlideIndex
        ? { ...slide, elements: updatedElements }
        : slide
    );
    handleUpdateSlides(updatedSlides);
    closeModal();
  };

  const getDefaultSize = (type) => {
    const sizes = {
      text: { width: 200, height: 100 },
      image: { width: 200, height: 200 },
      video: { width: 320, height: 180 },
      code: { width: 300, height: 200 }
    };
    return sizes[type];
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
          id: Date.now(),
          type: 'image',
          position: { x: 50, y: 50 },
          src: e.target.result,
          alt: file.name,
          size: { width: 200, height: 200 },
          file: file
        };
        const updatedElements = [...elements, newElement];
        setElements(updatedElements);

        const updatedSlides = slides.map((slide, index) =>
          index === currentSlideIndex
            ? { ...slide, elements: updatedElements }
            : slide
        );
        handleUpdateSlides(updatedSlides);
      };
      reader.readAsDataURL(file);
    }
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

  const closeModal = () => {
    setModalType(null);
    setCurrentElement(null);
  };

  const updateNotes = (notes) => {
    const updatedSlides = slides.map((s, i) =>
      i === currentSlideIndex ? { ...s, notes } : s
    );
    handleUpdateSlides(updatedSlides);
  };

  const handleNextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(prevIndex => prevIndex + 1);
    }
  };

  const handlePreviousSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prevIndex => prevIndex - 1);
    }
  };

  if (!presentation) {
    return (
      <Box sx={{ p: 4, textAlign: 'center', minHeight: '50vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
        <Typography variant="h6">Presentation not found</Typography>
        <Button variant="contained" onClick={() => navigate('/dashboard')}>
          Back to dashboard
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
        bgcolor: 'background.default',
      }}
    >
      <EditorHeader
        title={title}
        onBack={handleBackToDashboard}
        onEditTitle={() => setTitleDialogOpen(true)}
        onEditThumbnail={() => setThumbnailDialogOpen(true)}
        onDeletePresentation={() => setDeleteDialogOpen(true)}
        onPresentFromCurrent={() => {
          setSlideshowStartIndex(currentSlideIndex);
          setSlideshowOpen(true);
        }}
        onPresentFromBeginning={() => {
          setSlideshowStartIndex(0);
          setSlideshowOpen(true);
        }}
        showSpeakerNotes={showSpeakerNotes}
        onShowSpeakerNotesChange={setShowSpeakerNotes}
      />

      <InsertToolbar
        onAddText={() => openModal('text')}
        onAddImage={() => openModal('image')}
        onImportImage={() => fileInputRef.current?.click()}
        onAddVideo={() => openModal('video')}
        onAddCode={() => openModal('code')}
        onDeleteSlide={handleDeleteSlide}
        canDeleteSlide={slides.length > 0}
      />
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        hidden
        onChange={handleDirectImageUpload}
      />

      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ mx: 2, mt: 1, flexShrink: 0 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <SlideFilmstrip
          slides={slides}
          currentIndex={currentSlideIndex}
          onSelect={setCurrentSlideIndex}
          onAddSlide={handleAddSlide}
        />

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0,
            bgcolor: '#eceff1',
          }}
        >
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: { xs: 1, sm: 3 },
            }}
          >
            <Box
              sx={{
                width: '100%',
                maxWidth: 960,
                aspectRatio: '16 / 9',
                position: 'relative',
                bgcolor: '#ffffff',
                borderRadius: 1,
                boxShadow: '0 2px 6px rgba(60,64,67,0.15), 0 8px 24px rgba(60,64,67,0.1)',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {elements.map((el) => (
                <Box
                  key={el.id}
                  sx={{
                    position: 'absolute',
                    top: el.position.y,
                    left: el.position.x,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 0.5,
                    p: 0.5,
                    width: el.size?.width || 'auto',
                    height: el.size?.height || 'auto',
                    cursor: isDragging ? 'grabbing' : 'grab',
                    userSelect: 'none',
                    bgcolor: 'background.paper',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
                    '&:hover': { borderColor: 'primary.light' },
                  }}
                  onMouseDown={(e) => handleMouseDown(e, el)}
                  onDoubleClick={() => openModal(el.type, el)}
                >
                  <Tooltip title="Remove">
                    <IconButton
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: -12,
                        right: -12,
                        zIndex: 1000,
                        bgcolor: 'error.main',
                        color: 'error.contrastText',
                        width: 26,
                        height: 26,
                        '&:hover': { bgcolor: 'error.dark' },
                      }}
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => handleDeleteElement(el.id, e)}
                    >
                      <CloseIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>

                  <SlideElementContent el={el} />

                  <Box
                    className="resize-handle"
                    sx={{
                      position: 'absolute',
                      bottom: 2,
                      right: 2,
                      width: 12,
                      height: 12,
                      bgcolor: 'primary.main',
                      cursor: 'se-resize',
                      borderRadius: '50%',
                      zIndex: 1000,
                      border: '2px solid #fff',
                      boxShadow: 1,
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Box>

          <Box
            sx={{
              flexShrink: 0,
              borderTop: 1,
              borderColor: 'divider',
              bgcolor: 'grey.50',
              px: 2,
              py: 1.5,
            }}
          >
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 0.75 }}>
              Speaker notes
            </Typography>
            <TextField
              fullWidth
              multiline
              minRows={2}
              maxRows={6}
              size="small"
              placeholder="Notes for this slide (visible in Present mode when enabled in slideshow options)"
              value={slides[currentSlideIndex]?.notes ?? ''}
              onChange={(e) => updateNotes(e.target.value)}
              variant="outlined"
            />
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              py: 1,
              px: 2,
              borderTop: 1,
              borderColor: 'divider',
              bgcolor: 'background.paper',
              flexShrink: 0,
            }}
          >
            <Tooltip title="Previous slide (← or ↑)">
              <span>
                <IconButton size="small" onClick={handlePreviousSlide} disabled={currentSlideIndex === 0}>
                  <ChevronLeftIcon />
                </IconButton>
              </span>
            </Tooltip>
            <Typography variant="body2" color="text.secondary" sx={{ minWidth: 120, textAlign: 'center' }}>
              Slide {currentSlideIndex + 1} of {slides.length}
            </Typography>
            <Tooltip title="Next slide (→ or ↓)">
              <span>
                <IconButton
                  size="small"
                  onClick={handleNextSlide}
                  disabled={currentSlideIndex >= slides.length - 1}
                >
                  <ChevronRightIcon />
                </IconButton>
              </span>
            </Tooltip>
          </Box>
        </Box>
      </Box>

        <EditTitleDialog
          open={isTitleDialogOpen}
          onClose={() => setTitleDialogOpen(false)}
          title={title}
          setTitle={setTitle}
          onSave={handleSaveTitle}
        />

        <EditThumbnailDialog
          open={isThumbnailDialogOpen}
          onClose={() => setThumbnailDialogOpen(false)}
          thumbnail={thumbnail}
          setThumbnail={async (newThumbnail) => {
            try {
              await validateThumbnail(newThumbnail);
              setThumbnail(newThumbnail);
            } catch (error) {
              setError('Invalid thumbnail URL. Please try another.');
            }
          }}
          onSave={handleSaveThumbnail}
        />

        <DeleteConfirmationDialog
          open={isDeleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          onConfirm={handleDeletePresentation}
        />

        <TextDialog
          isOpen={modalType === 'text'}
          onClose={closeModal}
          textData={textData}
          setTextData={setTextData}
          onSave={() => addOrUpdateElement('text')}
          currentElement={currentElement}
        />

        <ImageDialog
          isOpen={modalType === 'image'}
          onClose={closeModal}
          imageData={imageData}
          setImageData={setImageData}
          onSave={() => addOrUpdateElement('image')}
          currentElement={currentElement}
          handleFileUpload={handleFileUpload}
        />

        <VideoDialog
          isOpen={modalType === 'video'}
          onClose={closeModal}
          videoData={videoData}
          setVideoData={setVideoData}
          onSave={() => addOrUpdateElement('video')}
          currentElement={currentElement}
        />

        <CodeDialog
          isOpen={modalType === 'code'}
          onClose={closeModal}
          codeData={codeData}
          setCodeData={setCodeData}
          onSave={() => addOrUpdateElement('code')}
          currentElement={currentElement}
        />

      <SlideshowOverlay
        open={slideshowOpen}
        onClose={() => setSlideshowOpen(false)}
        slides={slides}
        title={title}
        initialIndex={slideshowStartIndex}
        showNotes={showSpeakerNotes}
      />
    </Box>
  );
};

export default Presentation;