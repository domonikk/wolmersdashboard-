import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  FormGroup,
  FormControlLabel,
  Grid,
} from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { mealOptions } from '../data/mockData';

const Lunch = () => {
  const [meals, setMeals] = useState([]);
  const [selectedMeals, setSelectedMeals] = useState({});
  const [orderDate, setOrderDate] = useState('');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Simulate API call
    setMeals(mealOptions);
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    setOrderDate(today);
  }, []);

  const handleMealToggle = (mealId) => {
    setSelectedMeals((prev) => ({
      ...prev,
      [mealId]: !prev[mealId],
    }));
  };

  const handleAddToOrder = () => {
    const newOrders = meals
      .filter((meal) => selectedMeals[meal.id])
      .map((meal) => ({
        meal,
        quantity: 1,
      }));
    setOrders(newOrders);
  };

  const handleQuantityChange = (mealId, quantity) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.meal.id === mealId ? { ...order, quantity: Math.max(1, quantity) } : order
      )
    );
  };

  const totalCost = orders.reduce((sum, order) => sum + order.meal.price * order.quantity, 0);
  const monthlyTotal = totalCost * 20; // Assuming 20 school days per month

  return (
    <Box sx={{ width: '100%', padding: 2 }}>
      <Box className="mb-6">
        <Typography variant="h4" className="font-bold text-foreground mb-2">
          Lunch Management
        </Typography>
        <Typography variant="body1" className="text-muted-foreground">
          Select your meals and manage lunch orders
        </Typography>
      </Box>

      <Grid 
        container 
        spacing={3}
        sx={{
          width: '100%',
          margin: 0,
          '& .MuiGrid-item': {
            paddingTop: '24px',
            paddingLeft: '24px',
          }
        }}
      >
        <Grid 
          item 
          xs={12} 
          md={6} 
          lg={6}
          sx={{ 
            width: '100%',
            maxWidth: '100%'
          }}
        >
          <Card className="bg-card shadow-lg">
            <CardContent>
              <Box className="flex items-center gap-2 mb-4">
                <RestaurantMenuIcon className="text-primary" />
                <Typography variant="h6" className="font-semibold text-card-foreground">
                  Select Meals
                </Typography>
              </Box>

              <FormControl fullWidth className="mb-4">
                <TextField
                  label="Order Date"
                  type="date"
                  value={orderDate}
                  onChange={(e) => setOrderDate(e.target.value)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&.Mui-focused fieldset': {
                        borderColor: 'hsl(var(--primary))',
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: 'hsl(var(--primary))',
                    },
                  }}
                />
              </FormControl>

              <Box className="space-y-2 max-h-96 overflow-y-auto">
                {Object.entries(
                  meals.reduce((acc, meal) => {
                    if (!acc[meal.category]) acc[meal.category] = [];
                    acc[meal.category].push(meal);
                    return acc;
                  }, {})
                ).map(([category, categoryMeals]) => (
                  <Box key={category} className="mb-4">
                    <Typography variant="subtitle2" className="font-semibold text-primary mb-2">
                      {category}
                    </Typography>
                    <FormGroup>
                      {categoryMeals.map((meal) => (
                        <FormControlLabel
                          key={meal.id}
                          control={
                            <Checkbox
                              checked={selectedMeals[meal.id] || false}
                              onChange={() => handleMealToggle(meal.id)}
                              sx={{
                                color: 'hsl(var(--primary))',
                                '&.Mui-checked': {
                                  color: 'hsl(var(--primary))',
                                },
                              }}
                            />
                          }
                          label={
                            <Box className="flex justify-between w-full">
                              <span className="text-card-foreground">{meal.name}</span>
                              <span className="text-primary font-semibold">${meal.price.toFixed(2)}</span>
                            </Box>
                          }
                          className="mb-1"
                        />
                      ))}
                    </FormGroup>
                  </Box>
                ))}
              </Box>

              <Button
                variant="contained"
                fullWidth
                startIcon={<ShoppingCartIcon />}
                onClick={handleAddToOrder}
                className="mt-4 bg-primary hover:bg-primary/90"
                sx={{
                  backgroundColor: 'hsl(var(--primary))',
                  color: 'hsl(var(--primary-foreground))',
                  '&:hover': {
                    backgroundColor: 'hsl(var(--primary) / 0.9)',
                  },
                }}
              >
                Update Order
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid 
          item 
          xs={12} 
          md={12} 
          lg={6}
          sx={{ 
            width: '100%',
            maxWidth: '100%'
          }}
        >
          <Card className="bg-card shadow-lg">
            <CardContent>
              <Typography variant="h6" className="font-semibold text-card-foreground mb-4">
                Order Summary
              </Typography>

              <TableContainer component={Paper} className="mb-4 bg-background">
                <Table>
                  <TableHead>
                    <TableRow className="bg-secondary">
                      <TableCell className="text-secondary-foreground font-semibold">Item</TableCell>
                      <TableCell align="center" className="text-secondary-foreground font-semibold">
                        Quantity
                      </TableCell>
                      <TableCell align="right" className="text-secondary-foreground font-semibold">
                        Price
                      </TableCell>
                      <TableCell align="right" className="text-secondary-foreground font-semibold">
                        Total
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {orders.length > 0 ? (
                      orders.map((order) => (
                        <TableRow key={order.meal.id}>
                          <TableCell className="text-foreground">{order.meal.name}</TableCell>
                          <TableCell align="center">
                            <TextField
                              type="number"
                              value={order.quantity}
                              onChange={(e) => handleQuantityChange(order.meal.id, parseInt(e.target.value))}
                              size="small"
                              inputProps={{ min: 1, style: { textAlign: 'center' } }}
                              sx={{ width: '70px' }}
                            />
                          </TableCell>
                          <TableCell align="right" className="text-foreground">
                            ${order.meal.price.toFixed(2)}
                          </TableCell>
                          <TableCell align="right" className="text-primary font-semibold">
                            ${(order.meal.price * order.quantity).toFixed(2)}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} align="center" className="text-muted-foreground py-8">
                          No items in order. Select meals to get started.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box className="space-y-3 p-4 bg-secondary rounded-lg">
                <Box className="flex justify-between items-center">
                  <Typography variant="body1" className="text-secondary-foreground">
                    Daily Total:
                  </Typography>
                  <Typography variant="h6" className="font-bold text-primary">
                    ${totalCost.toFixed(2)}
                  </Typography>
                </Box>
                <Box className="flex justify-between items-center pt-3 border-t border-border">
                  <Typography variant="body1" className="text-secondary-foreground">
                    Estimated Monthly Cost:
                  </Typography>
                  <Typography variant="h5" className="font-bold text-primary">
                    ${monthlyTotal.toFixed(2)}
                  </Typography>
                </Box>
                <Typography variant="caption" className="text-muted-foreground block text-center mt-2">
                  * Based on 20 school days per month
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Lunch;