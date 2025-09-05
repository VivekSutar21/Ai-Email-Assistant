// src/App.jsx
import { useState } from 'react'
import './App.css'
import axios from 'axios'
import {
  Container,
  Typography,
  TextField,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  CircularProgress,
} from '@mui/material'

function App() {
  const [emailContent, setEmailContent] = useState('')
  const [tone, setTone] = useState('')
  const [generatedReply, setGeneratedReply] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    // implementation placeholder
    setLoading(true);
    setError('');
    try{
      const response = await axios.post("http://localhost:8080/api/email/generate", {
        emailContent,
        tone
      });
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data))

    }catch(error){
      setError('Failed to Generate Email Reply. Please Try Again');
      alert("Failed to Generate Reply of Your Email...")
      console.error(error);
    }finally{
      setLoading(false);
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h5" component="h4" gutterBottom>
        EMAIL REPLY GENERATOR
      </Typography>

      <Box sx={{ mx: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <TextField
          fullWidth
          multiline
          minRows={10}
          variant="outlined"
          label="Original Email Content"
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
        />

        <FormControl sx={{ width: 220 }}>
          <InputLabel id="tone-label">Tone (Optional)</InputLabel>
          <Select
            labelId="tone-label"
            value={tone}
            label="Tone (Optional)"
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="professional">Professional</MenuItem>
            <MenuItem value="friendly">Friendly</MenuItem>
            <MenuItem value="casual">Casual</MenuItem>
          </Select>
        </FormControl>
        <Button
          variant="contained"
          sx={{ backgroundColor: '#1A2A80', '&:hover': { backgroundColor: '#3B38A0' } }}
          onClick={handleSubmit}
          disabled={!emailContent || loading}
          fullWidth
        >
          {loading ? <CircularProgress size={24} /> : 'Generate Reply'}
        </Button>
      </Box>

      {error && (
        <Typography color='error' sx={{mb:2}}>
          {error}
        </Typography>
      )}

      {generatedReply && (
        <Box sx={{mt:3}}>
          <Typography variant='h6' gutterBottom> 
            Generated Reply
          </Typography>
          <TextField
              fullWidth
              multiline
              minRows={6}
              variant='outlined'
              value={generatedReply || ''}
                inputProps={{readOnly: true}}/>

        <Button 
          variant='outlined'
          sx={{mt:2}}
          onClick={() => navigator.clipboard.writeText(generatedReply)}>
              Copy to Clipboard
        </Button>
        </Box>
      )}
      
      
    </Container>
  )
}

export default App
