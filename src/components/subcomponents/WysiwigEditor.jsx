import React, { useState, useRef, useMemo } from 'react';
import JoditEditor from 'jodit-react';
import '../../App.css'

const WysiwigEditor = ({ placeholder, value, onChange }) => {
    const editor = useRef(null);

    const config = useMemo(
        () => ({
            readonly: false,
            height: 400,
            resizer: false,
            placeholder: placeholder || 'Start typing...',
        }),
        [placeholder]
    );

    return (
        <JoditEditor
            ref={editor}
            value={value}
            config={config}
            tabIndex={1}
            onBlur={(newContent) => onChange(newContent)}
            onChange={() => {}}
        />
    );
};

export default WysiwigEditor;
