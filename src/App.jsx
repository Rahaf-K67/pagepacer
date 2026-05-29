import React, { useState, useEffect } from 'react';

export default function App() {
  // --- APPLICATION STATE (MEMORY) ---
  const [library, setLibrary] = useState([]);
  const [goal, setGoal] = useState("12");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");
  const [pacingMessage, setPacingMessage] = useState("");
  const [isOnTrack, setIsOnTrack] = useState(true);

  // --- PILLAR 4: FOOLPROOF FORM VALIDATION ---
  const isFormValid = title.trim() !== "" && 
                      author.trim() !== "" && 
                      pages.trim() !== "" && 
                      Number(pages) > 0;

  // --- PILLAR 2: SMART RULES ENGINE (Pacing Predictor) ---
  useEffect(() => {
    const targetGoal = parseInt(goal) || 12;
    const currentMonth = new Date().getMonth() + 1; // January is 0, so we add 1
    const expectedBooks = (targetGoal / 12) * currentMonth;
    const actualBooks = library.length;

    if (actualBooks >= expectedBooks) {
      setPacingMessage(`🌸 Pace Status: On Track! Target for month ${currentMonth} is ${expectedBooks.toFixed(1)} books.`);
      setIsOnTrack(true);
    } else {
      const behindBy = expectedBooks - actualBooks;
      setPacingMessage(`⚠️ Pace Status: Behind by ${behindBy.toFixed(1)} books. Time to read!`);
      setIsOnTrack(false);
    }
  }, [library, goal]);

  // --- ACTIONS ---
  const handleAddBook = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      pages: parseInt(pages)
    };

    setLibrary([...library, newBook]);
    
    // Clear form inputs safely
    setTitle("");
    setAuthor("");
    setPages("");
  };

  // PILLAR 3: SAVE TO FILE (.json download)
  const downloadJSON = () => {
    if (library.length === 0) {
      alert("There is no data to save yet!");
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(library, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "pagepacer_library.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // PILLAR 3: LOAD FROM FILE (.json upload)
  const loadJSON = (e) => {
    const fileReader = new FileReader();
    const file = e.target.files[0];
    if (!file) return;

    fileReader.onload = (event) => {
      try {
        const parsedData = JSON.parse(event.target.result);
        if (Array.isArray(parsedData)) {
          setLibrary(parsedData);
        } else {
          alert("Invalid save file structure.");
        }
      } catch (err) {
        alert("Could not parse file. Ensure it is a valid JSON save file.");
      }
    };
    fileReader.readAsText(file);
  };

  // PILLAR 5: RESET APP
  const resetApp = () => {
    if (window.confirm("Are you sure you want to delete all entry progress?")) {
      setLibrary([]);
    }
  };

  // --- INLINE AESTHETIC STYLES ---
  const styles = {
    container: { backgroundColor: '#FFF5F5', minHeight: '100vh', fontFamily: 'Helvetica, Arial, sans-serif', color: '#4A3B32', padding: '20px' },
    card: { backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '20px', maxWidth: '500px', margin: '0 auto 20px auto', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid #F0E6E6' },
    input: { width: '100%', padding: '10px', margin: '6px 0 14px 0', border: '1px solid #FFB6C1', borderRadius: '6px', boxSizing: 'border-box', fontSize: '14px' },
    button: { width: '100%', padding: '12px', borderRadius: '6px', border: 'none', fontWeight: 'bold', fontSize: '15px', transition: '0.2s' },
    utilBtn: { backgroundColor: '#FFC0CB', color: '#4A3B32', border: '1px solid #FFB6C1', padding: '8px 12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }
  };

  return (
    <div style={styles.container}>
      {/* Title Header */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: '#FF69B4', fontSize: '32px', margin: '0 0 5px 0' }}>🎀 pagepacer</h1>
        <p style={{ fontStyle: 'italic', color: '#9E8E86', margin: 0 }}>Your Aesthetic Reading Companion</p>
      </div>

      {/* PILLAR 6: 3-STEP MINI GUIDE */}
      <div style={styles.card}>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#FF69B4' }}>📖 How to Use This App</h3>
        <ol style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
          <li>Adjust your yearly target goal below.</li>
          <li>Fill out your finished book details safely.</li>
          <li>Save a physical copy using the Data Controls.</li>
        </ol>
      </div>

      {/* INPUT PANEL FORM */}
      <div style={styles.card}>
        <form onSubmit={handleAddBook}>
          <label style={{ fontWeight: 'bold' }}>Yearly Goal:</label>
          <input type="number" value={goal} onChange={(e) => setGoal(e.target.value)} style={styles.input} />

          <label style={{ fontWeight: 'bold' }}>Book Title*:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={styles.input} />

          <label style={{ fontWeight: 'bold' }}>Author Name*:</label>
          <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} style={styles.input} />

          <label style={{ fontWeight: 'bold' }}>Page Count*:</label>
          <input type="number" value={pages} onChange={(e) => setPages(e.target.value)} style={styles.input} />

          <button 
            type="submit" 
            disabled={!isFormValid}
            style={{
              ...styles.button,
              backgroundColor: isFormValid ? '#FF69B4' : '#E0D7D7',
              color: isFormValid ? '#FFFFFF' : '#A19999',
              cursor: isFormValid ? 'pointer' : 'not-allowed'
            }}
          >
            Add to Library
          </button>
        </form>
      </div>

      {/* PILLAR 1 & 2: OUTPUT DASHBOARD PANEL */}
      <div style={{...styles.card, backgroundColor: isOnTrack ? '#F0FFF0' : '#FFFFFF'}}>
        <h2 style={{ textAlign: 'center', margin: '0 0 5px 0', fontSize: '22px' }}>Books Read: {library.length}</h2>
        <p style={{ textAlign: 'center', fontStyle: 'italic', fontSize: '13px', color: isOnTrack ? '#4B8B3B' : '#D97443', margin: '0 0 15px 0' }}>
          {pacingMessage}
        </p>

        {/* Display List Box */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #F0E6E6', borderRadius: '6px', minHeight: '150px', padding: '10px' }}>
          {library.length === 0 ? (
            <p style={{ color: '#9E8E86', textAlign: 'center', fontStyle: 'italic', marginTop: '60px' }}>No books logged yet...</p>
          ) : (
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
              {library.map((book, index) => (
                <li key={book.id} style={{ padding: '8px 4px', borderBottom: '1px solid #FFF5F5', fontSize: '14px' }}>
                  🌸  {index + 1}. {book.title} • {book.author} ({book.pages}p)
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* DATA UTILITIES CONTROL PANEL */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', maxWidth: '500px', margin: '0 auto' }}>
        <button onClick={downloadJSON} style={styles.utilBtn}>⬇️ Save Library</button>
        
        <label style={{...styles.utilBtn, display: 'inline-block'}}>
          ⬆️ Load Library
          <input type="file" accept=".json" onChange={loadJSON} style={{ display: 'none' }} />
        </label>
        
        <button onClick={resetApp} style={{...styles.utilBtn, backgroundColor: '#FFD3D3'}}>🚨 Reset Data</button>
      </div>
    </div>
  );
}