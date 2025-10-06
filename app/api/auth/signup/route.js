import { createUser, authenticateUser, generateToken } from '../../../../lib/auth.js';

export async function POST(request) {
  try {
    const { firstName, lastName, email, password, company } = await request.json();

    if (!firstName || !lastName || !email || !password || !company) {
      return Response.json({ message: 'All fields are required' }, { status: 400 });
    }

    const user = await createUser({
      firstName,
      lastName,
      email,
      password,
      company,
    });

    const token = generateToken(user);

    return Response.json({
      message: 'User created successfully',
      user,
      token,
    }, { status: 201 });
  } catch (error) {
    return Response.json({ message: error.message }, { status: 400 });
  }
}
