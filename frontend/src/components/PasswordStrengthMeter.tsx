import { Check, X } from "lucide-react"

const PasswordCriteria = ({ password }: { password: string }) => {
    const criteria = [
        { label: 'At least 6 characters', met: password.length >= 6 },
        { label: 'Contains a uppercase', met: /[A-Z]/.test(password) },
        { label: 'Contains a lowercase', met: /[a-z]/.test(password) },
        { label: 'Contains a number', met: /\d/.test(password) },
        { label: 'Contains a special character', met: /[^A-Za-z0-9]/.test(password) },
    ]

    return (
        <div className="mt-2 space-y-1">
            {criteria.map((item, index) => (
                <div key={index} className="flex items-center text-sm">
                    {item.met ? (
                        <Check className="size-4 text-green-500 mr-2" />
                    ) : (
                        <X className="size-4 text-gray-500 mr-2" />
                    )}
                    <span className={`${item.met ? 'text-green-500' : 'text-gray-400'}`}>{item.label}</span>
                </div>
            ))}
        </div>
    )
}

const PasswordStrengthMeter = ({ password }: { password: string }) => {
    const getStrength = (password: string) => {
        let strength = 0
        if (password.length >= 6) strength++
        if (password.match(/[A-Z]/) && password.match(/[a-z]/)) strength++
        if (password.match(/\d/)) strength++
        if (password.match(/[^A-Za-z0-9]/)) strength++

        return strength
    }
    const getColor = (strength: number) => {
        if (strength === 0) return 'bg-red-500'
        if (strength === 1) return 'bg-red-400'
        if (strength === 2) return 'bg-yellow-500'
        if (strength === 3) return 'bg-yellow-400'
        return 'bg-green-500'
    }
    const getStrengthText = (strength: number) => {
        if (strength === 0) return 'Very Weak'
        if (strength === 1) return 'Weak'
        if (strength === 2) return 'Fair'
        if (strength === 3) return 'Good'
        return 'Strong'
    }

    const strength = getStrength(password)
    return (
        <div className="mt-2">
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-400">Password strength</span>
                <span className="text-sm text-gray-400">{getStrengthText(strength)}</span>
            </div>

            <div className="flex space-x-1">
                {[...Array(4)].map((_, index) => (
                    <div key={index} className={`h-1 w-1/4 rounded-full transition-colors duration-300 ${index < strength? getColor(strength): 'bg-gray-600'}`}>

                    </div>
                ))}
            </div>
            <PasswordCriteria password={password}/>
        </div>
    )
}

export default PasswordStrengthMeter