import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import api from '../api';
import toast from 'react-hot-toast';

const QRScanner = () => {
  const [scanResult, setScanResult] = useState(null);
  const [manualInput, setManualInput] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner('qr-reader', {
      qrbox: { width: 250, height: 250 },
      fps: 5,
    });

    scanner.render(onScanSuccess, onScanError);

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear scanner", error));
    };
  }, []);

  const onScanSuccess = (decodedText) => {
    if (processing) return;
    handleScan(decodedText);
  };

  const onScanError = (error) => {
  };

  const handleScan = async (qrCodeHash) => {
    setProcessing(true);
    try {
      const { data } = await api.post('/registrations/scan/qr', { qrCodeHash });
      setScanResult({ type: 'success', data });
      toast.success(data.message);
    } catch (error) {
      setScanResult({ 
        type: 'error', 
        message: error.response?.data?.message || 'Invalid QR Code' 
      });
      toast.error(error.response?.data?.message || 'Invalid QR Code');
    } finally {
      setTimeout(() => setProcessing(false), 2000);
      setManualInput('');
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (manualInput) {
      handleScan(manualInput);
    }
  };

  return (
    <div className="container main-content animate-fade-in">
      <h1 className="title text-center">Ticket Scanner</h1>
      <p className="subtitle text-center mb-8">Scan student QR codes to mark attendance.</p>

      <div className="grid grid-cols-2" style={{ maxWidth: '900px', margin: '0 auto', gap: '2rem' }}>
        
        <div className="card glass card-body">
          <h3 className="mb-4 text-center">Camera Scanner</h3>
          <div id="qr-reader" style={{ width: '100%', borderRadius: '0.5rem', overflow: 'hidden' }}></div>
          
          <div className="mt-8">
            <h4 className="text-center mb-4 text-secondary">Or Enter Manually</h4>
            <form onSubmit={handleManualSubmit} className="flex gap-2">
              <input 
                type="text" 
                className="input-field" 
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="CP-..."
                style={{ marginBottom: 0 }}
              />
              <button type="submit" className="btn btn-primary" disabled={processing || !manualInput}>
                Submit
              </button>
            </form>
          </div>
        </div>

        <div className="card glass card-body flex" style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
          {processing && <div className="text-secondary text-center">Processing...</div>}
          
          {!processing && scanResult?.type === 'success' && (
            <div className="text-center animate-fade-in">
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '2.5rem' }}>
                ✓
              </div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--accent)' }}>Attendance Marked</h2>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{scanResult.data.user.fullName}</p>
              <p className="text-secondary">{scanResult.data.user.collegeEmail}</p>
            </div>
          )}

          {!processing && scanResult?.type === 'error' && (
            <div className="text-center animate-fade-in">
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '2.5rem' }}>
                ✗
              </div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--danger)' }}>Scan Failed</h2>
              <p>{scanResult.message}</p>
            </div>
          )}

          {!processing && !scanResult && (
            <div className="text-center text-secondary">
              <p style={{ fontSize: '4rem', marginBottom: '1rem' }}>📷</p>
              <p>Ready to scan. Point camera at QR code.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default QRScanner;
