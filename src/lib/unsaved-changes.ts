/** Menyimpan status form yang belum disimpan agar bisa dibaca di luar form. */
let unsaved = false;

export const setUnsavedChanges = (value: boolean) => {
  unsaved = value;
};

export const hasUnsavedChanges = () => unsaved;
