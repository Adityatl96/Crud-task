const express = require('express')
const app = express()
const port = 3000
const todoRoutes = require('./routes/v1');
const AppError = require('./utils/AppError');
const errorMiddleware = require('./middleware/error')

app.use(express.json());
app.use('/api/todos', todoRoutes);


app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});


app.use(errorMiddleware);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
