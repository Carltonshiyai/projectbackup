import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../utils/api';
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Heart, ShoppingCart, ArrowLeft, User, Tag, Calendar, DollarSign } from "lucide-react";
import { toast } from "sonner";
import '../styles/pages/ArtworkDetail.css';

export default function ArtworkDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, role } = useAuth();
  const [artwork, setArtwork] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArtwork();
  }, [id]);

  const fetchArtwork = async () => {
    try {
      const data = await apiRequest(`/api/gallery/${id}`);
      setArtwork(data);
    } catch (err) {
      setError('Error loading artwork');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      navigate('/auth');
      return;
    }

    try {
      await apiRequest('/api/cart', {
        method: 'POST',
        body: JSON.stringify({ artworkId: id }),
      });

      toast.success('Added to cart!');
      navigate('/cart');
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Error adding to cart');
    }
  };

  const handleAddToWishlist = async () => {
    if (!isLoggedIn) {
      navigate('/auth');
      return;
    }

    try {
      await apiRequest('/api/customer/artworks', {
        method: 'POST',
        body: JSON.stringify({ artworkId: id }),
      });

      toast.success('Added to wishlist!');
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      toast.error('Error adding to wishlist');
    }
  };

  if (loading) {
    return (
      <div className="artwork-detail-page">
        <div className="loading">Loading artwork...</div>
      </div>
    );
  }

  if (error || !artwork) {
    return (
      <div className="artwork-detail-page">
        <div className="error">{error || 'Artwork not found'}</div>
      </div>
    );
  }

  return (
    <div className="artwork-detail-page page">
      <div className="artwork-detail-container">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="back-button"
        >
          <ArrowLeft className="icon" size={16} />
          Back to Gallery
        </Button>

        <div className="artwork-detail-grid">
          <div className="artwork-detail-image">
            <Card>
              <CardContent className="image-content">
                <img
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  onError={(e) => {
                    e.target.src = '/placeholder-artwork.png';
                  }}
                />
              </CardContent>
            </Card>
          </div>

          <div className="artwork-detail-info">
            <Card>
              <CardHeader>
                <CardTitle className="artwork-title">{artwork.title}</CardTitle>
                <div className="artwork-meta">
                  <div className="meta-item">
                    <User className="icon" size={16} />
                    <span>by {artwork.artist}</span>
                  </div>
                  <div className="meta-item">
                    <Tag className="icon" size={16} />
                    <span>{artwork.category}</span>
                  </div>
                  <div className="meta-item">
                    <Calendar className="icon" size={16} />
                    <span>{new Date(artwork.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="artwork-price-section">
                  <div className="price-display">
                    <DollarSign className="icon" size={20} />
                    <span className="price">${artwork.price}</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="artwork-description">
                  <h3>Description</h3>
                  <p>{artwork.description}</p>
                </div>

                <Separator className="my-4" />

                <div className="artwork-actions">
                  {role === 'Collector' && (
                    <div className="action-buttons">
                      <Button onClick={handleAddToCart} className="add-to-cart-btn">
                        <ShoppingCart className="icon" size={18} />
                        Add to Cart
                      </Button>
                      <Button variant="outline" onClick={handleAddToWishlist}>
                        <Heart className="icon" size={18} />
                        Add to Wishlist
                      </Button>
                    </div>
                  )}
                  {role === 'Artist' && (
                    <Button variant="outline" onClick={() => navigate(`/edit-artwork/${id}`)}>
                      Edit Artwork
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
