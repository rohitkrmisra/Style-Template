# Editable Table Headings Feature

## Overview
You can now edit the table column headings for the **Fire Safety** and **Classification** sections through the column style palette dialog. The headings are saved automatically and displayed in the report preview.

## How to Use

### 1. Edit Table Headings via Palette Dialog

1. Open [section-manager.html](section-manager.html)
2. Click the **"Style"** button next to either:
   - **Fire Safety** section
   - **Classification** section
3. In the section preview, click the **palette icon** (🎨) on any column header
4. A **Column Styles** dialog will open
5. In the **"Column Name"** field at the top, edit the heading text
6. Customize other column styles (font, colors) if desired
7. Click **"Apply"** to save all changes

### 2. View in Report Preview

1. Go back to [section-manager.html](section-manager.html)
2. Click **"Generate Report Preview"**
3. Your custom table headings will be displayed in the preview

## What You Can Edit

### Fire Safety Section
- Column 1: Q# (default)
- Column 2: Question Text (default)
- Column 3: Score (default)
- Column 4: Response (default)
- Column 5: Previous (default)

### Classification Section
- Column 1: Report Tag (default)
- Column 2: Count (default)

## Features

- **Integrated editing**: Edit heading name directly in the column style dialog
- **Combined customization**: Change heading text and column styles in one place
- **Auto-save**: Headings are saved when you click "Apply" in the dialog
- **Real-time update**: The preview updates immediately after applying changes
- **Persistent**: Headings are saved in browser storage and persist across sessions

## Reset Options

### Reset Individual Column
- Open the column's palette dialog
- Change the heading name back to the original
- Click "Apply"

### Reset All Table Headings
- Go to [section-manager.html](section-manager.html)
- Click **"Reset All Styles"**
- This will reset:
  - All section styles
  - Global header styles
  - **All table headings** (back to default)

## Technical Details

### Storage
Table headings are stored in `localStorage` under the key `tableHeadings` with this structure:

```json
{
  "fireSafety": {
    "col1": "Question #",
    "col2": "Question Description",
    "col3": "Points",
    "col4": "Answer",
    "col5": "History"
  },
  "classification": {
    "col1": "Category",
    "col2": "Total"
  }
}
```

### Files Modified
1. **section-style-editor.html** - Added heading name field to column style modal
2. **report-preview.js** - Added function to apply saved headings in preview
3. **section-manager.html** - Updated reset function to include table headings

## Tips

- Keep headings short for better table layout
- You can edit heading text and column styles together
- Changes are only saved when you click "Apply" in the dialog
- The palette icon on each column opens its customization dialog
