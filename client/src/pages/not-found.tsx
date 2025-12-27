import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4 shadow-xl">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-destructive font-bold items-center text-xl">
            <AlertCircle className="h-8 w-8" />
            404 Page Not Found
          </div>

          <p className="mt-4 text-gray-600">
            The page you are looking for does not exist or you do not have permission to view it.
          </p>
          
          <Link href="/">
            <Button className="mt-6 w-full">Return to Home</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
