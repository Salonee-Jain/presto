/**
 * Slide layouts use a 960×540 reference frame (16:9, matches editor max slide width).
 * Elements are regular editor elements; users can move and edit them freely.
 */

function textElement(text, position, size, { fontSize = '1.1em', color = '#1a1a1a' } = {}) {
  return {
    id: 0,
    type: 'text',
    text,
    fontSize,
    color,
    size,
    position,
  };
}

/**
 * @param {number} slideId - base id for the new slide (used to derive unique element ids)
 * @returns {{ elements: object[], layout: string }}
 */
function buildBlank() {
  return { elements: [], layout: 'blank' };
}

function buildTitle() {
  return {
    layout: 'title',
    elements: [
      textElement(
        'Presentation title',
        { x: 80, y: 210 },
        { width: 800, height: 140 },
        { fontSize: '2.35em', color: '#111827' }
      ),
    ],
  };
}

function buildTitleSubtitle() {
  return {
    layout: 'titleSubtitle',
    elements: [
      textElement(
        'Slide title',
        { x: 80, y: 160 },
        { width: 800, height: 90 },
        { fontSize: '1.85em', color: '#111827' }
      ),
      textElement(
        'Subtitle or tagline goes here',
        { x: 80, y: 270 },
        { width: 800, height: 60 },
        { fontSize: '1.2em', color: '#4b5563' }
      ),
    ],
  };
}

function buildTitleBody() {
  return {
    layout: 'titleBody',
    elements: [
      textElement(
        'Slide title',
        { x: 60, y: 48 },
        { width: 840, height: 72 },
        { fontSize: '1.65em', color: '#111827' }
      ),
      textElement(
        '• First point\n• Second point\n• Third point',
        { x: 60, y: 140 },
        { width: 840, height: 340 },
        { fontSize: '1.05em', color: '#374151' }
      ),
    ],
  };
}

function buildTwoColumn() {
  return {
    layout: 'twoColumn',
    elements: [
      textElement(
        'Slide title',
        { x: 60, y: 40 },
        { width: 840, height: 64 },
        { fontSize: '1.5em', color: '#111827' }
      ),
      textElement(
        'Left column\n\nAdd supporting text.',
        { x: 60, y: 130 },
        { width: 400, height: 360 },
        { fontSize: '1em', color: '#374151' }
      ),
      textElement(
        'Right column\n\nAdd supporting text.',
        { x: 500, y: 130 },
        { width: 400, height: 360 },
        { fontSize: '1em', color: '#374151' }
      ),
    ],
  };
}

function buildSection() {
  return {
    layout: 'section',
    elements: [
      textElement(
        'Section heading',
        { x: 60, y: 220 },
        { width: 840, height: 100 },
        { fontSize: '2em', color: '#4f46e5' }
      ),
    ],
  };
}

function buildCaption() {
  return {
    layout: 'caption',
    elements: [
      textElement(
        'Title',
        { x: 60, y: 48 },
        { width: 840, height: 56 },
        { fontSize: '1.4em', color: '#111827' }
      ),
      textElement(
        '[ Add image or video using the toolbar ]',
        { x: 60, y: 120 },
        { width: 840, height: 280 },
        { fontSize: '1em', color: '#9ca3af' }
      ),
      textElement(
        'Caption or source line',
        { x: 60, y: 420 },
        { width: 840, height: 48 },
        { fontSize: '0.95em', color: '#6b7280' }
      ),
    ],
  };
}

const BUILDERS = {
  blank: buildBlank,
  title: buildTitle,
  titleSubtitle: buildTitleSubtitle,
  titleBody: buildTitleBody,
  twoColumn: buildTwoColumn,
  section: buildSection,
  caption: buildCaption,
};

export const SLIDE_LAYOUTS = [
  { id: 'blank', label: 'Blank', description: 'Empty slide' },
  { id: 'title', label: 'Title', description: 'Large centered title' },
  { id: 'titleSubtitle', label: 'Title & subtitle', description: 'Title with subtitle' },
  { id: 'titleBody', label: 'Title & body', description: 'Title with bullet area' },
  { id: 'twoColumn', label: 'Two columns', description: 'Title and two text columns' },
  { id: 'section', label: 'Section', description: 'Bold section divider' },
  { id: 'caption', label: 'Caption', description: 'Title, media placeholder, caption' },
];

export const LAYOUT_LABEL_BY_ID = Object.fromEntries(SLIDE_LAYOUTS.map((l) => [l.id, l.label]));

/**
 * @param {string} layoutId
 * @param {number} slideId - unique slide id
 */
export function buildSlideFromLayout(layoutId, slideId) {
  const build = BUILDERS[layoutId] || buildBlank;
  const { elements, layout } = build();
  const uniqueElements = assignUniqueElementIds(elements, slideId);
  return {
    id: slideId,
    elements: uniqueElements,
    layout,
    notes: '',
  };
}

function assignUniqueElementIds(elements, slideId) {
  return elements.map((el, i) => ({
    ...el,
    id: slideId + i + 1,
  }));
}
