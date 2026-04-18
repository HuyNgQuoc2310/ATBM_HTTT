import React, { useState } from 'react';
import CryptoJS from 'crypto-js';
import JSEncrypt from 'jsencrypt';

function App() {
  const [tab, setTab] = useState('symmetric');

  // --- STATES CHO ĐỐI XỨNG (AES / DES) ---
  const [symAlgo, setSymAlgo] = useState('AES');
  const [symText, setSymText] = useState('');
  const [symKey, setSymKey] = useState('my-secret-key');
  const [symResult, setSymResult] = useState('');

  // --- STATES CHO BẤT ĐỐI XỨNG (RSA) ---
  const [rsaText, setRsaText] = useState('');
  const [publicKey, setPublicKey] = useState('');
  const [privateKey, setPrivateKey] = useState('');
  const [rsaResult, setRsaResult] = useState('');

  // ==========================================
  // HÀM XỬ LÝ: MÃ HÓA ĐỐI XỨNG (AES/DES)
  // ==========================================
  const handleSymEncrypt = () => {
    if (!symText || !symKey) return alert('Vui lòng nhập văn bản và khóa!');
    let encrypted = '';
    if (symAlgo === 'AES') {
      encrypted = CryptoJS.AES.encrypt(symText, symKey).toString();
    } else {
      encrypted = CryptoJS.DES.encrypt(symText, symKey).toString();
    }
    setSymResult(encrypted);
  };

  const handleSymDecrypt = () => {
    if (!symText || !symKey) return alert('Vui lòng nhập văn bản và khóa!');
    try {
      let decryptedBytes;
      if (symAlgo === 'AES') {
        decryptedBytes = CryptoJS.AES.decrypt(symText, symKey);
      } else {
        decryptedBytes = CryptoJS.DES.decrypt(symText, symKey);
      }
      const decryptedText = decryptedBytes.toString(CryptoJS.enc.Utf8);
      if (!decryptedText) throw new Error();
      setSymResult(decryptedText);
    } catch {
      alert('Giải mã thất bại! Sai khóa hoặc sai thuật toán.');
    }
  };

  // ==========================================
  // HÀM XỬ LÝ: MÃ HÓA BẤT ĐỐI XỨNG (RSA)
  // ==========================================
  const generateRSAKeys = () => {
    setPublicKey('Đang tạo khóa... Vui lòng đợi.');
    setPrivateKey('Đang tạo khóa... Vui lòng đợi.');
    // setTimeout để UI không bị đơ khi render
    setTimeout(() => {
      const crypt = new JSEncrypt({ default_key_size: 1024 });
      crypt.getKey();
      setPublicKey(crypt.getPublicKey());
      setPrivateKey(crypt.getPrivateKey());
    }, 100);
  };

  const handleRsaEncrypt = () => {
    if (!rsaText || !publicKey) return alert('Vui lòng nhập văn bản và tạo Public Key!');
    const encryptor = new JSEncrypt();
    encryptor.setPublicKey(publicKey);
    const encrypted = encryptor.encrypt(rsaText);
    setRsaResult(encrypted || 'Lỗi mã hóa RSA (Dữ liệu quá dài?)');
  };

  const handleRsaDecrypt = () => {
    if (!rsaText || !privateKey) return alert('Vui lòng nhập văn bản đã mã hóa và tạo Private Key!');
    const decryptor = new JSEncrypt();
    decryptor.setPrivateKey(privateKey);
    const decrypted = decryptor.decrypt(rsaText);
    setRsaResult(decrypted || 'Giải mã thất bại! Sai khóa Private.');
  };

  // ==========================================
  // GIAO DIỆN (UI)
  // ==========================================
  return (
    <div style={{ padding: '10px', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Mật Mã Hóa: Đối Xứng vs Bất Đối Xứng</h1>
      
      {/* NÚT CHUYỂN TAB */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', justifyContent: 'center' }}>
        <button onClick={() => setTab('symmetric')} style={{ padding: '10px 20px', backgroundColor: tab === 'symmetric' ? '#007BFF' : '#ccc', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>
          Mã hóa Đối xứng (AES/DES)
        </button>
        <button onClick={() => setTab('asymmetric')} style={{ padding: '10px 20px', backgroundColor: tab === 'asymmetric' ? '#28A745' : '#ccc', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>
          Mã hóa Bất đối xứng (RSA)
        </button>
      </div>

      {/* --- TAB ĐỐI XỨNG --- */}
      {tab === 'symmetric' && (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h2>Mã hóa Đối xứng (Dùng chung 1 khóa)</h2>
          
          <label>Chọn thuật toán: </label>
          <select value={symAlgo} onChange={(e) => setSymAlgo(e.target.value)} style={{ marginBottom: '10px', padding: '5px' }}>
            <option value="AES">AES (Khuyên dùng - Nhanh, bảo mật cao)</option>
            <option value="DES">DES (Cũ hơn)</option>
          </select>

          <div>
            <p><strong>Khóa Bí Mật (Secret Key):</strong></p>
            <input type="text" value={symKey} onChange={(e) => setSymKey(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
          </div>

          <div>
            <p><strong>Văn bản đầu vào:</strong></p>
            <textarea rows="4" value={symText} onChange={(e) => setSymText(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} placeholder="Nhập văn bản cần mã hóa hoặc chuỗi cần giải mã..." />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <button onClick={handleSymEncrypt} style={{ padding: '10px', backgroundColor: '#007BFF', color: 'white', border: 'none', cursor: 'pointer', flex: 1 }}>🔒 MÃ HÓA</button>
            <button onClick={handleSymDecrypt} style={{ padding: '10px', backgroundColor: '#DC3545', color: 'white', border: 'none', cursor: 'pointer', flex: 1 }}>🔓 GIẢI MÃ</button>
          </div>

          <div>
            <p><strong>Kết quả:</strong></p>
            <textarea rows="4" value={symResult} readOnly style={{ width: '100%', padding: '8px', backgroundColor: '#f9f9f9' }} />
          </div>
        </div>
      )}

      {/* --- TAB BẤT ĐỐI XỨNG --- */}
      {tab === 'asymmetric' && (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h2>Mã hóa Bất đối xứng (Khóa Công Khai & Khóa Bí Mật)</h2>
          
          <button onClick={generateRSAKeys} style={{ padding: '10px 20px', backgroundColor: '#FFC107', border: 'none', cursor: 'pointer', marginBottom: '20px', fontWeight: 'bold' }}>
            🔑 Tạo cặp khóa RSA mới
          </button>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <div style={{ flex: 1 }}>
              <p><strong>Khóa Công Khai (Public Key):</strong> <i>Dùng để Mã hóa</i></p>
              <textarea rows="4" value={publicKey} readOnly style={{ width: '100%', padding: '8px', fontSize: '12px' }} />
            </div>
            <div style={{ flex: 1 }}>
              <p><strong>Khóa Bí Mật (Private Key):</strong> <i>Dùng để Giải mã</i></p>
              <textarea rows="4" value={privateKey} readOnly style={{ width: '100%', padding: '8px', fontSize: '12px' }} />
            </div>
          </div>

          <div>
            <p><strong>Văn bản đầu vào:</strong></p>
            <textarea rows="4" value={rsaText} onChange={(e) => setRsaText(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} placeholder="Nhập văn bản (Mã hóa dùng Public Key / Giải mã dùng Private Key)..." />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <button onClick={handleRsaEncrypt} style={{ padding: '10px', backgroundColor: '#007BFF', color: 'white', border: 'none', cursor: 'pointer', flex: 1 }}>🔒 MÃ HÓA (Dùng Public Key)</button>
            <button onClick={handleRsaDecrypt} style={{ padding: '10px', backgroundColor: '#DC3545', color: 'white', border: 'none', cursor: 'pointer', flex: 1 }}>🔓 GIẢI MÃ (Dùng Private Key)</button>
          </div>

          <div>
            <p><strong>Kết quả:</strong></p>
            <textarea rows="4" value={rsaResult} readOnly style={{ width: '100%', padding: '8px', backgroundColor: '#f9f9f9' }} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;