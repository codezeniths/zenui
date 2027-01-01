import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarStatus,
} from "@codezeniths/zenui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@codezeniths/zenui/dialog";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@codezeniths/zenui/hovercard";
import { MailPlus, ShieldCheck, Users } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";
import { useState } from "react";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Input } from "@codezeniths/zenui/input";
import { Label } from "@codezeniths/zenui/label";
import { TEAM_MEMBERS } from "@/data/mock-world";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";
import { UndoButton } from "@codezeniths/zenui/button/undo-button";

interface PendingInvite {
  id: string;
  email: string;
  role: "Admin" | "Engineer" | "Viewer";
  sentAt: string;
}

const INITIAL_INVITES: PendingInvite[] = [
  {
    id: "inv_1",
    email: "kavya@northwindlabs.example",
    role: "Engineer",
    sentAt: "2h ago",
  },
  {
    id: "inv_2",
    email: "siddharth@northwindlabs.example",
    role: "Viewer",
    sentAt: "Yesterday",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TeamPage() {
  const [invites, setInvites] = useState<PendingInvite[]>(INITIAL_INVITES);
  const [inviteEmail, setInviteEmail] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSendInvite = () => {
    const email = inviteEmail.trim();
    if (!email) return;
    setInvites((prev) => [
      {
        id: `inv_${Date.now()}`,
        email,
        role: "Engineer",
        sentAt: "Just now",
      },
      ...prev,
    ]);
    setInviteEmail("");
    setDialogOpen(false);
    toast.success(`Invitation sent to ${email}`);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Typography as="h1" variant="h2">
            Team
          </Typography>
          <Typography as="p" variant="paragraph" color="muted" className="mt-1">
            Manage workspace members, access roles, MFA status, and pending
            invitations.
          </Typography>
        </div>

        <div className="flex items-center gap-4">
          <AvatarGroup max={4} size="md">
            {TEAM_MEMBERS.map((member) => (
              <Avatar key={member.id} size="md">
                <AvatarFallback>{initials(member.name)}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="primary"
                size="sm"
                leftIcon={<MailPlus className="size-4" aria-hidden="true" />}
              >
                Invite member
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite a teammate</DialogTitle>
                <DialogDescription>
                  Send an email invitation to join Northwind Labs with Engineer
                  access.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2 py-2">
                <Label htmlFor="invite-email">Work email</Label>
                <Input
                  id="invite-email"
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="teammate@northwindlabs.example"
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  onClick={handleSendInvite}
                >
                  Send invite
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="size-4" aria-hidden="true" />
            Active members ({TEAM_MEMBERS.length})
          </CardTitle>
          <CardDescription>
            Hover any member to inspect their team and security posture.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>MFA</TableHead>
                <TableHead className="text-right">Last active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TEAM_MEMBERS.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <HoverCard>
                      <HoverCardTrigger asChild>
                        <button
                          type="button"
                          className="flex items-center gap-3 text-left"
                        >
                          <div className="relative">
                            <Avatar size="sm">
                              <AvatarFallback>
                                {initials(member.name)}
                              </AvatarFallback>
                            </Avatar>
                            <AvatarStatus
                              status={
                                member.lastActive === "Now" ? "online" : "away"
                              }
                              size="sm"
                            />
                          </div>
                          <div>
                            <Typography
                              as="p"
                              variant="label"
                              color="heading"
                              className="hover:underline"
                            >
                              {member.name}
                            </Typography>
                            <Typography
                              as="p"
                              variant="fineprint"
                              family="mono"
                              color="muted"
                            >
                              {member.email}
                            </Typography>
                          </div>
                        </button>
                      </HoverCardTrigger>
                      <HoverCardContent className="w-64 space-y-2">
                        <Typography as="p" variant="label" color="heading">
                          {member.name}
                        </Typography>
                        <Typography as="p" variant="caption" color="muted">
                          {member.role} · {member.team} team
                        </Typography>
                        <div className="flex items-center gap-1.5 text-xs">
                          <ShieldCheck
                            className="text-success size-3.5"
                            aria-hidden="true"
                          />
                          <span>
                            {member.mfaEnabled
                              ? "Hardware/TOTP MFA active"
                              : "MFA enrollment pending"}
                          </span>
                        </div>
                      </HoverCardContent>
                    </HoverCard>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="tint"
                      color={member.role === "Owner" ? "primary" : "info"}
                      size="sm"
                    >
                      {member.role}
                    </Badge>
                  </TableCell>
                  <TableCell>{member.team}</TableCell>
                  <TableCell>
                    <Badge
                      variant="tint"
                      color={member.mfaEnabled ? "success" : "warning"}
                      size="sm"
                    >
                      {member.mfaEnabled ? "Enabled" : "Pending"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs">
                    {member.lastActive}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pending invitations ({invites.length})</CardTitle>
          <CardDescription>
            Revocations include a brief grace window so accidental clicks can be
            undone.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {invites.length === 0 ? (
            <Typography as="p" variant="paragraph" color="muted">
              No pending invitations.
            </Typography>
          ) : (
            invites.map((inv) => (
              <div
                key={inv.id}
                className="border-line bg-inset/40 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3"
              >
                <div className="min-w-0">
                  <Typography as="p" variant="label" family="mono">
                    {inv.email}
                  </Typography>
                  <Typography as="p" variant="fineprint" color="muted">
                    {inv.role} · Sent {inv.sentAt}
                  </Typography>
                </div>
                <UndoButton
                  label="Revoke invite"
                  doneLabel="Revoked"
                  duration={4000}
                  size="sm"
                  onCommit={() => {
                    setInvites((prev) => prev.filter((item) => item.id !== inv.id));
                    toast.info(`Revoked invite for ${inv.email}`);
                  }}
                  onUndo={() => toast.success(`Kept invite for ${inv.email}`)}
                />
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
