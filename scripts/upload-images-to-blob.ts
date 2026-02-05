import { put } from '@vercel/blob'
import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'

async function uploadImages() {
  const imagesDir = join(process.cwd(), 'public', 'images')
  
  try {
    const files = readdirSync(imagesDir).filter(file => file.endsWith('.jpg'))
    
    console.log(`Found ${files.length} images to upload`)
    
    const results: Record<string, string> = {}
    
    for (const file of files) {
      const filePath = join(imagesDir, file)
      const fileBuffer = readFileSync(filePath)
      const blob = new Blob([fileBuffer], { type: 'image/jpeg' })
      
      console.log(`Uploading ${file}...`)
      
      const result = await put(`carretinhas/${file}`, blob, {
        access: 'public',
      })
      
      results[file] = result.url
      console.log(`Uploaded: ${result.url}`)
    }
    
    console.log('\n\nAll URLs:')
    console.log(JSON.stringify(results, null, 2))
    
  } catch (error) {
    console.error('Error:', error)
  }
}

uploadImages()
