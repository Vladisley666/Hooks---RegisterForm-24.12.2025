import { useState } from 'react';

const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.username.trim()) {
            newErrors.username = "Ім'я користувача обов'язкове";
        } else if (formData.username.length < 3) {
            newErrors.username = "Ім'я має бути не менше 3 символів";
        }

        if (!formData.email) {
            newErrors.email = "Email обов'язковий";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email некоректний";
        }

        if (!formData.password) {
            newErrors.password = "Пароль обов'язковий";
        } else if (formData.password.length < 6) {
            newErrors.password = "Пароль має бути не менше 6 символів";
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Паролі не співпадають";
        }

        if (!formData.agreeTerms) {
            newErrors.agreeTerms = "Необхідно погодитися з умовами";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            console.log('Дані форми:', formData);
            setSubmitted(true);
            setErrors({});
        } else {
            setErrors(newErrors);
        }
    };

    if (submitted) {
        return (
            <div style={{
                padding: '20px',
                backgroundColor: '#d4edda',
                border: '1px solid #c3e6cb',
                borderRadius: '4px',
                color: '#155724'
            }}>
                <h3>✅ Реєстрація успішна!</h3>
                <p>Дякуємо за реєстрацію, {formData.username}!</p>
                <button
                    onClick={() => {
                        setSubmitted(false);
                        setFormData({
                            username: '',
                            email: '',
                            password: '',
                            confirmPassword: '',
                            agreeTerms: false
                        });
                    }}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#155724',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Зареєструвати ще
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} style={{
            padding: '20px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            backgroundColor: '#f9f9f9'
        }}>
            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                    Ім'я користувача: *
                </label>
                <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    style={{
                        width: '100%',
                        padding: '8px',
                        border: errors.username ? '1px solid red' : '1px solid #ccc',
                        borderRadius: '4px',
                        boxSizing: 'border-box'
                    }}
                />
                {errors.username && (
                    <p style={{ color: 'red', fontSize: '14px', margin: '5px 0 0' }}>
                        {errors.username}
                    </p>
                )}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                    Email: *
                </label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                        width: '100%',
                        padding: '8px',
                        border: errors.email ? '1px solid red' : '1px solid #ccc',
                        borderRadius: '4px',
                        boxSizing: 'border-box'
                    }}
                />
                {errors.email && (
                    <p style={{ color: 'red', fontSize: '14px', margin: '5px 0 0' }}>
                        {errors.email}
                    </p>
                )}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                    Пароль: *
                </label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    style={{
                        width: '100%',
                        padding: '8px',
                        border: errors.password ? '1px solid red' : '1px solid #ccc',
                        borderRadius: '4px',
                        boxSizing: 'border-box'
                    }}
                />
                {errors.password && (
                    <p style={{ color: 'red', fontSize: '14px', margin: '5px 0 0' }}>
                        {errors.password}
                    </p>
                )}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                    Підтвердження пароля: *
                </label>
                <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    style={{
                        width: '100%',
                        padding: '8px',
                        border: errors.confirmPassword ? '1px solid red' : '1px solid #ccc',
                        borderRadius: '4px',
                        boxSizing: 'border-box'
                    }}
                />
                {errors.confirmPassword && (
                    <p style={{ color: 'red', fontSize: '14px', margin: '5px 0 0' }}>
                        {errors.confirmPassword}
                    </p>
                )}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                    />
                    <span>Я погоджуюсь з умовами використання *</span>
                </label>
                {errors.agreeTerms && (
                    <p style={{ color: 'red', fontSize: '14px', margin: '5px 0 0' }}>
                        {errors.agreeTerms}
                    </p>
                )}
            </div>

            <button
                type="submit"
                style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
            >
                Зареєструватися
            </button>
        </form>
    );
};

export default RegistrationForm;