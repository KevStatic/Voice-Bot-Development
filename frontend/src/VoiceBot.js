import React, { useState, useEffect, useRef } from 'react';
import { sendMessage } from './api';

function useSpeechRecognition(onResult) {
    const recognitionRef = useRef(null);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = 'en-IN';

        rec.onresult = (e) => {
            const text = e.results[0][0].transcript;
            onResult(text);
        };

        rec.onerror = (e) => console.error('Speech recognition error', e);

        recognitionRef.current = rec;
        return () => {
            try { rec.stop(); } catch (e) { }
        };
    }, [onResult]);

    const start = () => recognitionRef.current && recognitionRef.current.start();
    const stop = () => recognitionRef.current && recognitionRef.current.stop();

    return { start, stop };
}

export default function VoiceBot() {
    const [status, setStatus] = useState('idle');
    const [transcript, setTranscript] = useState('');
    const [reply, setReply] = useState('');

    const onResult = React.useCallback(async (text) => {
        setTranscript(text);
        setStatus('sending');

        try {
            const { reply } = await sendMessage(text);
            setReply(reply);
            speak(reply);
            setStatus('idle');
        } catch (err) {
            console.error(err);
            setReply('Sorry, something went wrong.');
            speak('Sorry, something went wrong.');
            setStatus('idle');
        }
    }, []);

    const { start } = useSpeechRecognition(onResult);

    function speak(text) {
        if (!window.speechSynthesis) return;
        const ut = new SpeechSynthesisUtterance(text);
        ut.lang = 'en-IN';
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(ut);
    }

    return (
        <div>
            <div style={{ marginBottom: 10 }}>
                <button onClick={() => { setStatus('listening'); start(); }} disabled={status === 'listening'}>
                    Start Listening
                </button>
                <span style={{ marginLeft: 8 }}>{status}</span>
            </div>

            <div style={{ marginTop: 12 }}>
                <strong>User:</strong>
                <div style={{ padding: 8, border: '1px solid #ddd', minHeight: 40 }}>{transcript || '---'}</div>
            </div>

            <div style={{ marginTop: 12 }}>
                <strong>Bot:</strong>
                <div style={{ padding: 8, border: '1px solid #ddd', minHeight: 40 }}>{reply || '---'}</div>
            </div>
        </div>
    );
}
