export async function readDemoImage(file, vi) {
  if (!file?.size) return ''
  const types = ['image/jpeg', 'image/png', 'image/webp']
  if (!types.includes(file.type) || file.size > 10 * 1024 * 1024) {
    throw new Error(vi ? 'Chọn ảnh JPG, PNG hoặc WebP dưới 10 MB.' : 'Choose a JPG, PNG or WebP image under 10 MB.')
  }

  const source = await createImageBitmap(file).catch(() => {
    throw new Error(vi ? 'Không thể đọc ảnh đã chọn.' : 'The selected image could not be read.')
  })
  try {
    const scale = Math.min(1, 1000 / Math.max(source.width, source.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(source.width * scale))
    canvas.height = Math.max(1, Math.round(source.height * scale))
    canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/webp', 0.73)
  } finally {
    source.close()
  }
}

export function writeError(error, vi) {
  if (error.name === 'QuotaExceededError') {
    return vi ? 'Bộ nhớ demo đã đầy. Hãy xóa một ảnh hoặc dùng ảnh nhỏ hơn.' : 'Demo storage is full. Delete an image or choose a smaller one.'
  }
  if (error.name === 'SecurityError') {
    return vi ? 'Trình duyệt đã chặn bộ nhớ demo.' : 'The browser blocked demo storage.'
  }
  return error.message || (vi ? 'Không thể lưu thay đổi.' : 'Could not save changes.')
}
