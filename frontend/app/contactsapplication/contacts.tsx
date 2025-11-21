import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "~/components/ui/tabs"
import ContactList from "./contactlist"
import FileUploader from "./upload"


export function ContactsApplication() {
  return (
    <div className="w-[600px]">
      <Tabs defaultValue="upload">
        <TabsList>
          <TabsTrigger value="upload">Upload</TabsTrigger>
          <TabsTrigger value="contacts">Contacts</TabsTrigger>
        </TabsList>
        <TabsContent value="upload">
          <Card>
            <CardHeader>
              <CardTitle>Upload</CardTitle>
              <CardDescription>
                Upload your contacts csv file here.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <FileUploader />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="contacts">
          <Card>
            <CardHeader>
              <CardTitle>Contacts</CardTitle>
              <CardDescription>
                List of your contacts.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <ContactList />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
