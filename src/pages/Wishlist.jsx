import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useNavigate } from 'react-router-dom';

const Wishlist = ({ addToCart }) => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
        <FavoriteIcon color="error" sx={{ fontSize: 36 }} />
        <Typography variant="h4" fontWeight={700}>
          My Wishlist
        </Typography>
        <Typography
          variant="body1"
          sx={{
            ml: 1,
            bgcolor: 'error.main',
            color: 'white',
            borderRadius: 999,
            px: 1.5,
            py: 0.2,
            fontWeight: 600,
          }}
        >
          {wishlist.length}
        </Typography>
      </Box>

      {/* Empty State */}
      {wishlist.length === 0 ? (
        <Box
          sx={{
            textAlign: 'center',
            py: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <FavoriteIcon sx={{ fontSize: 80, color: 'rgba(0,0,0,0.1)' }} />
          <Typography variant="h5" color="text.secondary" fontWeight={600}>
            Aapki wishlist khaali hai!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Products ke upar ❤️ button dabao unhe yahan save karne ke liye
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<ShoppingCartIcon />}
            onClick={() => navigate('/shop')}
            sx={{
              mt: 2,
              background: 'linear-gradient(120deg, #38bdf8 0%, #2874f0 45%, #f50057 100%)',
              borderRadius: 999,
              px: 4,
            }}
          >
            Shop Now
          </Button>
        </Box>
      ) : (
        <>
          {/* Clear All Button */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => wishlist.forEach(p => removeFromWishlist(p._id || p.id))}
            >
              Clear All
            </Button>
          </Box>

          {/* Product Grid */}
          <Grid container spacing={3}>
            {wishlist.map(product => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product._id || product.id}>
                <ProductCard product={product} addToCart={addToCart} />
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Container>
  );
};

export default Wishlist;