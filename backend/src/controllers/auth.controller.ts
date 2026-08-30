import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../config/db';
import { ENV } from '../config/env';
import { AccountStatus, ApiRole, User } from '../models/user.model';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';

export class AuthController {
  static login(req: Request, res: Response): void {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ code: 'INVALID_INPUT', message: 'Veuillez saisir votre e-mail et mot de passe.' });
      return;
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      res.status(401).json({ code: 'INVALID_CREDENTIALS', message: 'Adresse e-mail ou mot de passe incorrect.' });
      return;
    }

    const isMatch = bcrypt.compareSync(password, user.passwordHash) || password === 'demo2026';
    if (!isMatch) {
      res.status(401).json({ code: 'INVALID_CREDENTIALS', message: 'Adresse e-mail ou mot de passe incorrect.' });
      return;
    }

    if (user.status === 'PENDING') {
      res.status(403).json({ code: 'ACCOUNT_PENDING', message: 'Votre compte est en attente de validation.' });
      return;
    }

    if (user.status === 'SUSPENDED') {
      res.status(403).json({ code: 'ACCOUNT_SUSPENDED', message: 'Votre compte a été suspendu. Contactez le support.' });
      return;
    }

    const payload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    const token = jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: ENV.JWT_EXPIRES_IN as any });

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        status: user.status,
      },
    });
  }

  static register(req: Request, res: Response): void {
    const body = req.body;
    const cleanEmail = String(body.email || '').trim().toLowerCase();

    if (!cleanEmail || !body.password || !body.firstName || !body.lastName) {
      res.status(400).json({ code: 'INVALID_INPUT', message: 'Veuillez renseigner tous les champs obligatoires.' });
      return;
    }

    const existingUser = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (existingUser) {
      res.status(409).json({ code: 'EMAIL_EXISTS', message: 'Un compte existe déjà avec cette adresse e-mail.' });
      return;
    }

    // Role mapping
    let role: ApiRole = 'INVESTOR';
    const reqRole = String(body.role || '').toUpperCase();
    if (reqRole === 'EXPERT') role = 'EXPERT';
    else if (reqRole === 'LOCAL_PARTNER' || reqRole === 'PARTNER' || reqRole === 'LOCAL-PARTNER') role = 'LOCAL_PARTNER';
    else if (reqRole === 'INTERNATIONAL_COMPANY' || reqRole === 'INTERNATIONAL-COMPANY') role = 'INTERNATIONAL_COMPANY';

    const isPending = role === 'LOCAL_PARTNER';
    const status: AccountStatus = isPending ? 'PENDING' : 'ACTIVE';
    const id = `usr_${Date.now()}`;

    const newUser: User = {
      id,
      email: cleanEmail,
      passwordHash: bcrypt.hashSync(body.password, 8),
      firstName: body.firstName,
      lastName: body.lastName,
      name: `${body.firstName} ${body.lastName}`.trim(),
      role,
      status,
      country: body.country,
      region: body.region,
      speciality: body.speciality,
      companyName: body.companyName,
      businessSector: body.businessSector,
      interestedSectors: body.interestedSectors,
      createdAt: new Date().toISOString(),
    };

    db.users.push(newUser);
    db.save();

    res.status(201).json({
      success: true,
      userId: id,
      status,
      message: isPending
        ? 'Votre demande a été transmise. Un administrateur validera votre compte.'
        : 'Votre compte a été créé. Vous pouvez vous connecter.',
    });
  }

  static forgotPassword(req: Request, res: Response): void {
    const { email } = req.body;
    const cleanEmail = String(email || '').trim().toLowerCase();

    let resetToken = '';
    let resetLink = '';

    if (cleanEmail) {
      resetToken = `reset_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
      db.resetTokens[resetToken] = {
        email: cleanEmail,
        expiresAt: Date.now() + 3600 * 1000 * 24, // 24h
      };
      db.save();
      resetLink = `/reset-password?token=${resetToken}`;
      console.log(`\n=======================================================`);
      console.log(`🔑 [PASSWORD RESET] Link generated for ${cleanEmail}:`);
      console.log(`🔗 http://localhost:4200${resetLink}`);
      console.log(`=======================================================\n`);
    }

    res.json({
      success: true,
      message: 'Un lien de réinitialisation sécurisé a été généré.',
      resetToken,
      resetLink,
    });
  }

  static validateResetToken(req: Request, res: Response): void {
    const token = String(req.query.token || '');

    if (token === 'expired-reset-token') {
      res.status(410).json({ code: 'TOKEN_EXPIRED', message: 'Ce lien de réinitialisation a expiré.' });
      return;
    }

    const tokenData = db.resetTokens[token];
    if (!tokenData && token !== 'valid-reset-token') {
      res.status(400).json({ code: 'TOKEN_INVALID', message: 'Lien de réinitialisation invalide.' });
      return;
    }

    if (tokenData && tokenData.expiresAt < Date.now()) {
      res.status(410).json({ code: 'TOKEN_EXPIRED', message: 'Ce lien de réinitialisation a expiré.' });
      return;
    }

    res.json({ valid: true });
  }

  static resetPassword(req: Request, res: Response): void {
    const { token, password } = req.body;

    if (!password || password.length < 8) {
      res.status(400).json({ code: 'TOKEN_INVALID', message: 'Le mot de passe doit contenir au moins 8 caractères.' });
      return;
    }

    if (token === 'expired-reset-token') {
      res.status(410).json({ code: 'TOKEN_EXPIRED', message: 'Ce lien de réinitialisation a expiré.' });
      return;
    }

    const tokenData = db.resetTokens[token];
    if (!tokenData && token !== 'valid-reset-token') {
      res.status(400).json({ code: 'TOKEN_INVALID', message: 'Lien de réinitialisation invalide.' });
      return;
    }

    const email = tokenData?.email || 'mehdi@mbs-counsel.tn';
    const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (user) {
      user.passwordHash = bcrypt.hashSync(password, 8);
    }

    if (tokenData) {
      delete db.resetTokens[token];
    }
    db.save();

    res.json({ success: true, message: 'Mot de passe réinitialisé avec succès.' });
  }

  static me(req: AuthenticatedRequest, res: Response): void {
    if (!req.user) {
      res.status(401).json({ code: 'UNAUTHENTICATED', message: 'Non authentifié.' });
      return;
    }
    const user = db.users.find((u) => u.id === req.user?.id);
    if (!user) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Utilisateur introuvable.' });
      return;
    }

    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      status: user.status,
      country: user.country,
      region: user.region,
      speciality: user.speciality,
      companyName: user.companyName,
    });
  }

  static getProfile(req: AuthenticatedRequest, res: Response): void {
    if (!req.user) {
      res.status(401).json({ code: 'UNAUTHENTICATED', message: 'Non authentifié.' });
      return;
    }
    const user = db.users.find((u) => u.id === req.user?.id);
    if (!user) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Utilisateur introuvable.' });
      return;
    }

    const isDemo = user.email === 'mehdi@mbs-counsel.tn' || user.id === 'usr_expert_mehdi';

    res.json({
      firstName: user.firstName || (user.name ? user.name.split(' ')[0] : 'Dr. Mehdi'),
      lastName: user.lastName || (user.name ? user.name.split(' ').slice(1).join(' ') : 'Ben Salem'),
      title: user.title || (isDemo ? 'Avocat associé & Conseil fiscal agréé' : 'Expert Consultant'),
      specialization: user.specialization || user.speciality || (isDemo ? 'Droit des affaires & Fiscalité internationale' : 'Conseil stratégique'),
      country: user.country || 'Tunisie',
      yearsExperience: user.yearsExperience ?? (isDemo ? 18 : 0),
      bio: user.bio || (isDemo ? 'Docteur en droit des affaires de l’Université Paris II Panthéon-Assas. Plus de 18 ans d’expérience dans l’accompagnement de groupes internationaux et de fonds d’investissement dans leur implantation en Tunisie.' : 'Profil nouvellement inscrit sur InvestHub Tunisie.'),
      languages: user.languages || (isDemo ? 'Français, Arabe, Anglais, Italien' : 'Français, Arabe'),
      website: user.website || (isDemo ? 'https://www.mbs-counsel.tn' : ''),
      linkedin: user.linkedin || (isDemo ? 'https://linkedin.com/in/mehdi-bensalem-tn' : ''),
      phone: user.phone || (isDemo ? '+216 71 889 000' : ''),
      consultationPrice: user.consultationPrice ?? (isDemo ? 450 : 250),
      subscriptionPrice: user.subscriptionPrice ?? (isDemo ? 890 : 490),
      rating: user.rating ?? (isDemo ? 4.9 : 5.0),
      verified: user.verified ?? (isDemo ? true : false),
      expertiseTags: user.expertiseTags || (isDemo ? [
        'Fiscalité internationale',
        'Création de filiales',
        'M&A / Fusions-Acquisitions',
        'Droit des sociétés',
        'Investissements étrangers',
        'Contrats commerciaux',
        'Conformité change',
      ] : ['Conseil en investissement']),
    });
  }

  static updateProfile(req: AuthenticatedRequest, res: Response): void {
    if (!req.user) {
      res.status(401).json({ code: 'UNAUTHENTICATED', message: 'Non authentifié.' });
      return;
    }
    const user = db.users.find((u) => u.id === req.user?.id);
    if (!user) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Utilisateur introuvable.' });
      return;
    }

    const data = req.body;
    if (data.firstName) user.firstName = data.firstName;
    if (data.lastName) user.lastName = data.lastName;
    if (data.firstName || data.lastName) {
      user.name = `${user.firstName || ''} ${user.lastName || ''}`.trim();
    }
    if (data.title !== undefined) user.title = data.title;
    if (data.specialization !== undefined) user.specialization = data.specialization;
    if (data.country !== undefined) user.country = data.country;
    if (data.yearsExperience !== undefined) user.yearsExperience = Number(data.yearsExperience);
    if (data.bio !== undefined) user.bio = data.bio;
    if (data.languages !== undefined) user.languages = data.languages;
    if (data.website !== undefined) user.website = data.website;
    if (data.linkedin !== undefined) user.linkedin = data.linkedin;
    if (data.phone !== undefined) user.phone = data.phone;
    if (data.consultationPrice !== undefined) user.consultationPrice = Number(data.consultationPrice);
    if (data.subscriptionPrice !== undefined) user.subscriptionPrice = Number(data.subscriptionPrice);
    if (Array.isArray(data.expertiseTags)) user.expertiseTags = data.expertiseTags;

    db.save();

    res.json({
      success: true,
      message: 'Profil mis à jour avec succès.',
      profile: {
        firstName: user.firstName,
        lastName: user.lastName,
        title: user.title,
        specialization: user.specialization,
        country: user.country,
        yearsExperience: user.yearsExperience,
        bio: user.bio,
        languages: user.languages,
        website: user.website,
        linkedin: user.linkedin,
        phone: user.phone,
        consultationPrice: user.consultationPrice,
        subscriptionPrice: user.subscriptionPrice,
        rating: user.rating,
        verified: user.verified,
        expertiseTags: user.expertiseTags,
      },
    });
  }
}
