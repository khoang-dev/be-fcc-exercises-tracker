module.exports = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGO_URI,
  nodeEnv: process.env.NODE_ENV || "development",
  
  // API configuration
  api: {
    prefix: "/api",
    version: "v1",
  },
  
  // Database configuration
  database: {
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  },
}; 