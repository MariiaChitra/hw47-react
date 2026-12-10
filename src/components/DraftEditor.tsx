import React from 'react';

interface DraftEditorProps {
    text: string;
    charCount: number;
    showPreview: boolean;
    onTextChange: (newText: string) => void;
    onClear: () => void;
    onTogglePreview: () => void;
}

export const DraftEditor: React.FC<DraftEditorProps> = ({
                                                            text,
                                                            charCount,
                                                            showPreview,
                                                            onTextChange,
                                                            onClear,
                                                            onTogglePreview,
                                                        }) => {
    return (
        <div className="editor-container">
      <textarea
          className="draft-textarea"
          rows={8}
          placeholder="Write your message here..."
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
      />

            <div className="controls">
                <span className="char-counter">Characters: {charCount}</span>

                <div className="buttons">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onTogglePreview}
                    >
                        {showPreview ? 'Hide preview' : 'Show preview'}
                    </button>

                    <button
                        type="button"
                        className="btn btn-danger"
                        onClick={onClear}
                        disabled={text.length === 0}
                    >
                        Clear draft
                    </button>
                </div>
            </div>

            {showPreview && (
                <div className="preview-box">
                    <h3>Preview</h3>
                    <p className="preview-content">
                        {text.trim() ? text : <em>Draft is empty...</em>}
                    </p>
                </div>
            )}
        </div>
    );
};