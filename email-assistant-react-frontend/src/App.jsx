// import { useState } from 'react'
// import './App.css'
// import { Box, Button, CircularProgress, Container, FormControl, Input, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
// import axios from 'axios';

// function App() {
//   const [emailContent, setEmailContent] = useState('');
//   const [tone, setTone] = useState('');
//   const [generatedReply, setGeneratedReply] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const response = await axios.post("http://localhost:8080/api/email/generate", {
//        emailContent,
//        tone 
//       });
//       setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
//     } catch (error) {
//       setError('Failed to generate eamil reply. Please try again');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container maxWidth="md" sx={{py:4}}>
//       <Typography variant='h3' component="h1" gutterBottom>
//         Email Reply Generator
//       </Typography>

//       <Box sx={{ mx: 3 }}>
//         <TextField 
//           fullWidth
//           multiline
//           rows={6}
//           variant='outlined'
//           label="Original Email Content"
//           value={emailContent || ''}
//           onChange={(e) => setEmailContent(e.target.value)}
//           sx={{ mb:2 }}/>

//           <FormControl fullWidth sx={{ mb:2 }}>
//             <InputLabel>Tone (Optional)</InputLabel>
//             <Select
//               value={tone || ''}
//               label={"Tone (Optional)"}
//               onChange={(e) => setTone(e.target.value)}>
//                 <MenuItem value="">None</MenuItem>
//                 <MenuItem value="professional">Professional</MenuItem>
//                 <MenuItem value="casual">Casual</MenuItem>
//                 <MenuItem value="friendly">Friendly</MenuItem>
//             </Select>
//           </FormControl>

//           <Button
//             variant='contained'
//             onClick={handleSubmit}
//             disabled={!emailContent || loading}
//             fullWidth>
//             {loading ? <CircularProgress size={24}/> : "Generate Reply"}
//           </Button>
//       </Box>

//       {error && (
//         <Typography color='error' sx={{ mb:2 }}>
//           {error}
//         </Typography>
//       )}

//       {generatedReply && (
//        <Box sx={{ mt: 3}}>
//           <Typography variant='h6' gutterBottom>
//             Generated Reply:
//           </Typography>
//           <TextField
//             fullWidth
//             multiline
//             rows={6}
//             variant='outlined'
//             value={generatedReply || ''}
//             inputProps={{ readOnly: true }}/>
        
//         <Button
//           variant='outlined'
//           sx={{ mt: 2 }}
//           onClick={() => navigator.clipboard.writeText(generatedReply)}>
//             Copy to Clipboard
//         </Button>
//        </Box> 
//       )}
//     </Container>
//   )
// }

// export default App



import { useState } from "react";
import "./App.css";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Alert,
  TextField,
  Typography,
  Chip,
  Divider,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import EmailIcon from "@mui/icons-material/Email";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SendIcon from "@mui/icons-material/Send";

import axios from "axios";

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedReply, setGeneratedReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/email/generate",
        {
          emailContent,
          tone,
        }
      );

      setGeneratedReply(
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data)
      );
    } catch (err) {
      setError("Failed to generate email reply. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedReply);
    setOpenSnackbar(true);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#EEF2FF 0%,#F8FAFC 50%,#FFFFFF 100%)",
        py: 6,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={12}
          sx={{
            borderRadius: 5,
            p: 5,
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Box textAlign="center" mb={4}>
            <EmailIcon
              sx={{
                fontSize: 55,
                color: "#2563EB",
                mb: 1,
              }}
            />

            <Typography
              variant="h3"
              fontWeight="bold"
              gutterBottom
            >
              AI Email Assistant
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                maxWidth: 600,
                mx: "auto",
              }}
            >
              Generate professional, friendly or casual email replies
              instantly using AI.
            </Typography>
          </Box>

          <Divider sx={{ mb: 4 }} />

          <Typography
            variant="h6"
            fontWeight="bold"
            gutterBottom
          >
            Original Email
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={8}
            label="Paste the received email here..."
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            sx={{
              mb: 1,
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
              },
            }}
          />

          <Box
            display="flex"
            justifyContent="space-between"
            mb={3}
          >
            <Typography
              variant="body2"
              color="text.secondary"
            >
              Enter the email you want AI to reply to.
            </Typography>

            <Chip
              label={`${emailContent.length} Characters`}
              color="primary"
              variant="outlined"
            />
          </Box>

          <Typography
            variant="h6"
            fontWeight="bold"
            gutterBottom
          >
            Select Tone
          </Typography>

          <FormControl
            fullWidth
            sx={{
              mb: 4,
            }}
          >
            <InputLabel>Tone</InputLabel>

            <Select
              value={tone}
              label="Tone"
              onChange={(e) => setTone(e.target.value)}
              sx={{
                borderRadius: 3,
              }}
            >
              <MenuItem value="">
                Default
              </MenuItem>

              <MenuItem value="professional">
                💼 Professional
              </MenuItem>

              <MenuItem value="friendly">
                😊 Friendly
              </MenuItem>

              <MenuItem value="casual">
                😄 Casual
              </MenuItem>
            </Select>
          </FormControl>

          <Button
            fullWidth
            size="large"
            variant="contained"
            startIcon={
              loading ? null : <AutoAwesomeIcon />
            }
            disabled={!emailContent || loading}
            onClick={handleSubmit}
            sx={{
              py: 1.8,
              borderRadius: 3,
              fontSize: 16,
              fontWeight: "bold",
              textTransform: "none",
              background:
                "linear-gradient(90deg,#2563EB,#7C3AED)",
              transition: ".3s",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: 8,
              },
            }}
          >
            {loading ? (
              <>
                <CircularProgress
                  size={24}
                  sx={{
                    color: "white",
                    mr: 2,
                  }}
                />
                Generating Reply...
              </>
            ) : (
              "Generate AI Reply"
            )}
          </Button>

          {error && (
            <Alert
              severity="error"
              sx={{
                mt: 3,
                borderRadius: 3,
              }}
            >
              {error}
            </Alert>
          )}


                    {generatedReply && (
            <Paper
              elevation={5}
              sx={{
                mt: 5,
                p: 4,
                borderRadius: 4,
                background: "#F8FAFC",
                border: "1px solid #E5E7EB",
              }}
            >
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  display="flex"
                  alignItems="center"
                  gap={1}
                >
                  <SendIcon color="primary" />
                  Generated Reply
                </Typography>

                <Chip
                  icon={<AutoAwesomeIcon />}
                  label="AI Generated"
                  color="success"
                />
              </Box>

              <TextField
                fullWidth
                multiline
                rows={10}
                value={generatedReply}
                InputProps={{
                  readOnly: true,
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    backgroundColor: "#FFFFFF",
                  },
                }}
              />

              <Box
                display="flex"
                justifyContent="flex-end"
                mt={3}
              >
                <Button
                  variant="outlined"
                  startIcon={<ContentCopyIcon />}
                  onClick={handleCopy}
                  sx={{
                    borderRadius: 3,
                    textTransform: "none",
                    px: 3,
                    fontWeight: "bold",
                    "&:hover": {
                      backgroundColor: "#EEF2FF",
                    },
                  }}
                >
                  Copy to Clipboard
                </Button>
              </Box>
            </Paper>
          )}

          <Snackbar
            open={openSnackbar}
            autoHideDuration={3000}
            onClose={() => setOpenSnackbar(false)}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "center",
            }}
          >
            <Alert
              severity="success"
              variant="filled"
              sx={{
                borderRadius: 2,
              }}
            >
              Reply copied to clipboard!
            </Alert>
          </Snackbar>

          <Divider sx={{ mt: 5, mb: 3 }} />

          <Typography
            align="center"
            color="text.secondary"
            variant="body2"
          >
            ✨ Powered by Gemini AI • Built with React, Material UI & Spring
            Boot
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default App;