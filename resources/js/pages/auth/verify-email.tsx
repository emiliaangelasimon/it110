// Components
import { Form, Head } from '@inertiajs/react';
import TextLink from '@/components/text-link';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { logout } from '@/routes';
import { code, send } from '@/routes/verification';

export default function VerifyEmail({ status }: { status?: string }) {
    return (
        <>
            <Head title="Email verification" />

            {status === 'verification-link-sent' && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                    A new verification code has been sent to the email address
                    you provided during registration.
                </div>
            )}

            <Form
                {...code.form()}
                resetOnSuccess={['code']}
                className="space-y-6 text-center"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-2 text-left">
                            <Label htmlFor="code">Verification code</Label>
                            <Input
                                id="code"
                                name="code"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                maxLength={6}
                                autoComplete="one-time-code"
                                autoFocus
                            />
                            <InputError message={errors.code} />
                        </div>

                        <Button disabled={processing}>
                            {processing && <Spinner />}
                            Verify email
                        </Button>
                    </>
                )}
            </Form>

            <Form {...send.form()} className="mt-6 text-center">
                {({ processing }) => (
                    <>
                        <Button disabled={processing} variant="secondary">
                            {processing && <Spinner />}
                            Resend verification code
                        </Button>

                        <TextLink
                            href={logout()}
                            className="mx-auto block text-sm"
                        >
                            Log out
                        </TextLink>
                    </>
                )}
            </Form>
        </>
    );
}

VerifyEmail.layout = {
    title: 'Email verification',
    description:
        'Please verify your email address by clicking on the link we just emailed to you.',
};
