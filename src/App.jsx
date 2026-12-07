import { useEffect, useState } from 'react';
import { Alert, Button, Card, Container, Spinner } from 'react-bootstrap';

export default function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const getQuote = async (lastId = 0) => {
    setLoading(true);
    setError('');
    setCopied(false);
    try {
      const res = await fetch(`/quote?last=${lastId}`);
      if (!res.ok) throw new Error();
      setQuote(await res.json());
    } catch {
      setError('Could not load a quote. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  const copyQuote = async () => {
    await navigator.clipboard.writeText(`"${quote.text}" - ${quote.author}`);
    setCopied(true);
  };

  return (
    <Container className="py-5" style={{ maxWidth: 560 }}>
      <Card className="shadow-sm text-center">
        <Card.Body className="p-4">
          <h1 className="h3 mb-4">Random Quote Generator</h1>

          {error && <Alert variant="danger">{error}</Alert>}
          {loading && <Spinner animation="border" className="mb-3" />}

          {!loading && !error && quote && (
            <figure>
              <blockquote className="blockquote">
                <p className="fs-3">“{quote.text}”</p>
              </blockquote>
              <figcaption className="blockquote-footer">{quote.author}</figcaption>
            </figure>
          )}

          <div className="d-flex gap-2 justify-content-center">
            <Button onClick={() => getQuote(quote?.id)} disabled={loading}>
              New quote
            </Button>
            <Button variant="outline-secondary" onClick={copyQuote} disabled={!quote || loading || !!error}>
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
