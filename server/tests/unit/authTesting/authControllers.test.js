import { describe, test, vi, expect, beforeEach } from "vitest";
import { userSignup } from "../../../src/controllers/authControllers.js";
import User from "../../../src/models/User.js";
import bcrypt from "bcryptjs";

//!sign-up user

vi.mock("../../../src/models/User.js", () => ({
  default: {
    findOne: vi.fn(),
    create: vi.fn(),
  },
}));

vi.mock("bcryptjs", () => ({
  default: {
    genSalt: vi.fn(),
    hash: vi.fn(),
  },
}));

describe("authentication controller", () => {
  let req;
  let res;

  beforeEach(() => {
    vi.clearAllMocks();

    req = {
      body: {
        email: "test@gmail.com",
        password: "password@1234",
      },
    };

    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
  });

  describe("user signup", () => {
    test("should register new user successfully", async () => {
      User.findOne.mockResolvedValue(null);
      bcrypt.genSalt.mockResolvedValue("fake-salt");
      bcrypt.hash.mockResolvedValue("hashed-password");
      User.create.mockResolvedValue({
        email: "test@gmail.com",
        passwordHash: "hashed-password",
      });

      await userSignup(req, res);

      expect(User.findOne).toHaveBeenCalledWith({
        email: "test@gmail.com",
      });

      expect(bcrypt.hash).toHaveBeenCalledWith("password@1234", "fake-salt");

      expect(User.create).toHaveBeenCalledWith({
        email: "test@gmail.com",
        passwordHash: "hashed-password",
      });

      expect(res.status).toHaveBeenCalledWith(201);

      expect(res.json).toHaveBeenCalledWith({
        message: "User is Registered",
      });
    });

    test("should reject existing user", async () => {
      User.findOne.mockResolvedValue({
        email: "test@gmail.com",
      });

      await userSignup(req, res);

      expect(User.findOne).toHaveBeenCalledWith({
        email: "test@gmail.com",
      });

      expect(res.status).toHaveBeenCalledWith(400);

      expect(res.json).toHaveBeenCalledWith({
        error: "User already exists",
      });
    });

    test("password should not be less than 8 characters", async () => {
      req.body.password = "sk12";

      await userSignup(req, res);

      expect(res.status).toHaveBeenCalledWith(400);

      expect(res.json).toHaveBeenCalledWith({
        error:
          "Password is less than 8 characters, password must be 8 characters or more",
      });
    });

    test("should reject if email doesnot include '@'", async () => {
      req.body.email = "saifgmail.com";

      await userSignup(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Email format is wrong, provide proper email",
      });
    });

    test("should reject if email doesnot end with '.com' ", async () => {
      req.body.email = "saif12@gmail";

      await userSignup(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Email format is wrong, provide proper email",
      });
    });

    test("should reject if there is no email or password given", async () => {
      req.body.email = "";
      req.body.password = "";

      await userSignup(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: "Please provide both Email and Password",
      });
    });

    test("should throw a 500 error if any internal server error happens", async () => {
      User.findOne.mockRejectedValue(new Error("Database Error"));

      await userSignup(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: "Database Error" });
    });
  });



});
