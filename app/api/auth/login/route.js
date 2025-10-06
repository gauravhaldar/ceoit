import { authenticateUser, generateToken } from '../../../../lib/auth.js';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return Response.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const user = await authenticateUser(email, password);
    const token = generateToken(user);

    return Response.json({
      message: 'Login successful',
      user,
      token,
    }, { status: 200 });
  } catch (error) {
    return Response.json({ message: error.message }, { status: 401 });
  }
}
