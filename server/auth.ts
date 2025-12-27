import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { User } from "@shared/schema";

const scryptAsync = promisify(scrypt);

declare global {
  namespace Express {
    interface User extends User {}
  }
}

export function setupAuth(app: Express) {
  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: false,
    store: storage.sessionStore,
  };

  if (app.get("env") === "production") {
    app.set("trust proxy", 1);
  }

  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      // For this demo, we auto-create users if they don't exist with the password "password"
      // or check against seeded users.
      // To keep it simple: "admin" / "password"
      
      let user = await storage.getUserByUsername(username);
      
      // Auto-seed for demo roles if not exists
      if (!user) {
        const roles = ['executive', 'manager', 'hr', 'sales', 'employee'];
        if (roles.includes(username)) {
            user = await storage.createUser({
                username,
                password: 'password', // Plaintext for demo simplicity or hashed in real app
                role: username,
                department: 'General',
                avatar: `https://ui-avatars.com/api/?name=${username}`
            });
        } else {
            return done(null, false, { message: "Invalid user. Try 'executive', 'manager', 'hr', 'sales', or 'employee'." });
        }
      }

      if (password !== user.password) {
          return done(null, false, { message: "Incorrect password" });
      }

      return done(null, user);
    }),
  );

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: number, done) => {
    const user = await storage.getUser(id);
    done(null, user);
  });

  app.post("/api/auth/login", passport.authenticate("local"), (req, res) => {
    res.status(200).json(req.user);
  });

  app.post("/api/auth/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    res.json(req.user);
  });
}
