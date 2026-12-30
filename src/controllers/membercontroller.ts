import { NextFunction, Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";

const memberService = new MemberService();

const memberController: T = {};

export default memberController;
